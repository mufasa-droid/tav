import { createAdminClient } from '@/lib/supabase/admin';
import { grantEnrolment } from '@/features/enrolments/service';
import { emailAdapter } from '@/lib/email';
import { buildEnrolmentConfirmationEmail } from '@/lib/email/templates';
import { paystack } from '@/lib/payments/paystack';
import { formatCurrency } from '@/lib/utils';
import type { Json } from '@/types/database';

export interface WebhookProcessResult {
  status: 'processed' | 'ignored' | 'failed';
  message: string;
}

/**
 * Idempotently processes payment provider webhooks.
 * Validates signature, confirms transaction server-side with Paystack API,
 * checks amount & currency integrity, and grants perpetual lifetime access.
 */
export async function processPaymentWebhookEvent(
  rawBody: string,
  signature: string
): Promise<WebhookProcessResult> {
  const adminClient = createAdminClient();

  // 1. Strict Webhook Signature Verification
  const webhookSecret = process.env.PAYSTACK_WEBHOOK_SECRET || process.env.PAYSTACK_SECRET_KEY;
  if (webhookSecret && !webhookSecret.includes('xxxx')) {
    const isValid = paystack.verifyWebhookSignature(rawBody, signature);
    if (!isValid) {
      return { status: 'failed', message: 'Invalid webhook signature' };
    }
  } else if (process.env.NODE_ENV === 'production') {
    return { status: 'failed', message: 'PAYSTACK_WEBHOOK_SECRET is required in production' };
  }

  let eventPayload: {
    event?: string;
    data?: {
      id?: string | number;
      reference?: string;
      status?: string;
      amount?: number;
      currency?: string;
      customer?: { email?: string };
      metadata?: { userId?: string; courseId?: string };
    };
  } = {};

  try {
    eventPayload = JSON.parse(rawBody);
  } catch {
    return { status: 'failed', message: 'Invalid JSON payload' };
  }

  const eventId = String(eventPayload.data?.id || eventPayload.data?.reference || Date.now());
  const provider = 'paystack';

  // 2. Idempotency Check: Prevent duplicate webhook processing
  const { data: existingEvent } = await adminClient
    .from('payment_webhook_events')
    .select('id, processing_status')
    .eq('provider', provider)
    .eq('provider_event_id', eventId)
    .maybeSingle();

  const eventRecord = existingEvent as { id?: string; processing_status?: string } | null;

  if (eventRecord && eventRecord.processing_status === 'processed') {
    return { status: 'ignored', message: 'Webhook event already processed' };
  }

  // Record webhook receipt in audit table
  await (adminClient.from('payment_webhook_events') as any).upsert(
    {
      provider,
      provider_event_id: eventId,
      payload: eventPayload as Json,
      processing_status: 'pending',
    },
    { onConflict: 'provider,provider_event_id' }
  );

  const reference = eventPayload.data?.reference;

  // 3. Handle failed charges cleanly without granting access
  if (eventPayload.event === 'charge.failed' && reference) {
    await (adminClient.from('payments') as any)
      .update({
        status: 'failed',
        updated_at: new Date().toISOString(),
      })
      .eq('provider_reference', reference);

    await (adminClient.from('payment_webhook_events') as any)
      .update({
        processing_status: 'processed',
        processed_at: new Date().toISOString(),
      })
      .eq('provider', provider)
      .eq('provider_event_id', eventId);

    return { status: 'processed', message: 'Failed charge recorded' };
  }

  // 4. Process charge.success event
  if (eventPayload.event === 'charge.success' && eventPayload.data) {
    if (!reference) {
      return { status: 'failed', message: 'Missing transaction reference' };
    }

    // 5. Server-to-server transaction verification with Paystack API
    const verified = await paystack.verifyTransaction(reference);

    if (verified.isSuccessful) {
      // Fetch pending payment row to verify amount & currency integrity
      const { data: existingPayment } = await adminClient
        .from('payments')
        .select('id, user_id, course_id, amount, currency')
        .eq('provider_reference', reference)
        .maybeSingle();

      const pendingRecord = existingPayment as {
        id: string;
        user_id: string;
        course_id: string;
        amount: number;
        currency: string;
      } | null;

      if (pendingRecord) {
        if (
          verified.amount < pendingRecord.amount ||
          verified.currency !== pendingRecord.currency
        ) {
          await (adminClient.from('payment_webhook_events') as any)
            .update({
              processing_status: 'failed',
              error_message: `Amount/currency mismatch: expected ${pendingRecord.amount} ${pendingRecord.currency}, got ${verified.amount} ${verified.currency}`,
              processed_at: new Date().toISOString(),
            })
            .eq('provider', provider)
            .eq('provider_event_id', eventId);

          return { status: 'failed', message: 'Payment amount or currency mismatch' };
        }
      }

      const userId =
        pendingRecord?.user_id ||
        ((eventPayload.data.metadata?.userId || verified.metadata?.userId) as string);
      const courseId =
        pendingRecord?.course_id ||
        ((eventPayload.data.metadata?.courseId || verified.metadata?.courseId) as string);

      if (userId && courseId) {
        const { data: paymentRow } = await (adminClient.from('payments') as any)
          .update({
            status: 'successful',
            verified_at: new Date().toISOString(),
          })
          .eq('provider_reference', reference)
          .select()
          .maybeSingle();

        const paymentRecord = paymentRow as { id?: string } | null;

        // 6. Grant perpetual lifetime course enrolment
        await grantEnrolment({
          userId,
          courseId,
          paymentId: paymentRecord?.id || pendingRecord?.id,
        });

        // 7. Send transactional confirmation email
        if (verified.customerEmail) {
          const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
          const emailContent = buildEnrolmentConfirmationEmail({
            courseTitle: 'Your Yorùbá Course',
            dashboardUrl: `${appUrl}/dashboard`,
            reference,
            amountFormatted: formatCurrency(verified.amount, verified.currency),
          });
          await emailAdapter.send({
            to: verified.customerEmail,
            subject: emailContent.subject,
            text: emailContent.text,
            html: emailContent.html,
          });
        }

        // Mark webhook event processed for idempotency
        await (adminClient.from('payment_webhook_events') as any)
          .update({
            processing_status: 'processed',
            processed_at: new Date().toISOString(),
          })
          .eq('provider', provider)
          .eq('provider_event_id', eventId);

        return { status: 'processed', message: 'Enrolment granted successfully' };
      }
    }
  }

  // Non-charge events or awaiting completion
  return { status: 'ignored', message: 'Event ignored or awaiting completion' };
}
