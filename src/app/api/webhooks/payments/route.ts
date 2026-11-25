import { NextRequest, NextResponse } from 'next/server';
import { processPaymentWebhookEvent } from '@/features/payments/webhook-handler';

/**
 * Payment Webhook Endpoint
 * Receives signed callbacks from payment gateways (e.g. Paystack).
 * Performs signature verification, idempotency checks, and provisions enrolment upon confirmed payment.
 */
export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get('x-paystack-signature') || '';

    const result = await processPaymentWebhookEvent(rawBody, signature);

    if (result.status === 'failed') {
      return NextResponse.json({ error: result.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, message: result.message });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Webhook error';
    console.error('Webhook processing failure:', error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

/**
 * Handles browser redirects after hosted checkout
 */
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const reference = searchParams.get('reference');

  if (reference) {
    // Redirect to dashboard with reference notice
    return NextResponse.redirect(new URL('/dashboard?payment=success', request.url));
  }

  return NextResponse.redirect(new URL('/courses', request.url));
}
