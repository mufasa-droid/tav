'use server';

import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { paystack } from '@/lib/payments/paystack';
import { isUserEnrolled, grantEnrolment } from '@/features/enrolments/service';
import { getPublishedCourses } from '@/features/courses/queries';
import { checkoutSchema } from '@/lib/validation';

export interface CheckoutInitResult {
  authorizationUrl?: string;
  redirectTo?: string;
  error?: string;
}

/**
 * Initializes a Paystack hosted checkout session for a single course.
 * Pricing and currency are resolved strictly server-side from the database/catalogue.
 */
export async function initializeCourseCheckout(
  courseId: string,
  courseSlug?: string
): Promise<CheckoutInitResult> {
  const validated = checkoutSchema.safeParse({ courseId });
  if (!validated.success) {
    return { error: validated.error.issues[0]?.message || 'Invalid course identifier.' };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !user.email) {
    const returnTarget = courseSlug ? `/courses/${courseSlug}` : '/courses';
    return {
      error: 'Please sign in or create an account to enrol.',
      redirectTo: `/sign-in?redirectTo=${encodeURIComponent(returnTarget)}`,
    };
  }

  // Prevent duplicate purchase if student already has lifetime access
  const alreadyEnrolled = await isUserEnrolled(user.id, courseId);
  if (alreadyEnrolled) {
    return {
      redirectTo: `/learn/${courseId}`,
    };
  }

  // Resolve authoritative course price server-side
  let price = 0;
  let currency = 'NGN';
  let courseTitle = 'Yorùbá Language Course';

  const { data: dbCourse } = await supabase
    .from('courses')
    .select('id, title, slug, price_amount, currency, status')
    .eq('id', courseId)
    .eq('status', 'published')
    .maybeSingle();

  if (dbCourse) {
    const record = dbCourse as {
      title: string;
      price_amount: number;
      currency: string;
    };
    price = record.price_amount;
    currency = record.currency || 'NGN';
    courseTitle = record.title;
  } else {
    // Fallback to baseline published catalogue when local DB is unseeded
    const baseline = await getPublishedCourses();
    const matched = baseline.find((c) => c.id === courseId);
    if (!matched || matched.status !== 'published') {
      return { error: 'This course is not currently available for enrolment.' };
    }
    price = matched.price_amount;
    currency = matched.currency || 'NGN';
    courseTitle = matched.title;
  }

  const reference = `tav_${courseId.slice(0, 8)}_${Date.now()}`;

  // Record pending payment attempt in database
  try {
    const { error: paymentError } = await (supabase.from('payments') as any).insert({
      user_id: user.id,
      course_id: courseId,
      provider: 'paystack',
      provider_reference: reference,
      amount: price,
      currency,
      status: 'pending',
      metadata: {
        courseTitle,
        courseSlug: courseSlug || '',
      },
    });

    if (paymentError) {
      console.warn('Could not record pending payment row (RLS/offline mode):', paymentError.message);
    }
  } catch {
    // Allow graceful continuation in unconfigured local dev mode
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const callbackUrl = `${appUrl}/checkout/success`;

  try {
    const payment = await paystack.initializePayment({
      email: user.email,
      amount: price,
      currency,
      reference,
      callbackUrl,
      metadata: {
        userId: user.id,
        courseId,
        courseSlug: courseSlug || '',
      },
    });

    return {
      authorizationUrl: payment.authorizationUrl,
    };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Checkout initialization failed';
    return { error: message };
  }
}

export interface PaymentVerificationStatus {
  status: 'successful' | 'pending' | 'failed' | 'unauthenticated' | 'not_found';
  courseId?: string;
  courseTitle?: string;
  amount?: number;
  currency?: string;
  reference?: string;
  isMockMode?: boolean;
  message?: string;
}

/**
 * Verifies a payment reference server-side for the checkout confirmation page.
 * Never grants access based solely on URL query parameters; confirms with Paystack API
 * or existing database records before reflecting confirmed enrolment.
 */
export async function verifyCheckoutReturn(
  reference: string,
  isMockParam?: boolean
): Promise<PaymentVerificationStatus> {
  if (!reference) {
    return { status: 'not_found', message: 'Missing payment reference.' };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { status: 'unauthenticated', message: 'Please sign in to view your payment status.' };
  }

  const isLivePaystack =
    Boolean(process.env.PAYSTACK_SECRET_KEY) &&
    !process.env.PAYSTACK_SECRET_KEY?.includes('xxxx');

  // 1. Check existing payment record in database
  try {
    const { data: paymentRow } = await supabase
      .from('payments')
      .select('id, user_id, course_id, amount, currency, status, metadata, courses(title)')
      .eq('provider_reference', reference)
      .eq('user_id', user.id)
      .maybeSingle();

    const record = paymentRow as {
      id: string;
      course_id: string;
      amount: number;
      currency: string;
      status: string;
      metadata?: { courseTitle?: string };
      courses?: { title?: string };
    } | null;

    if (record) {
      const courseTitle = record.courses?.title || record.metadata?.courseTitle || 'Yorùbá Course';

      if (record.status === 'successful') {
        return {
          status: 'successful',
          courseId: record.course_id,
          courseTitle,
          amount: record.amount,
          currency: record.currency,
          reference,
        };
      }

      // If still pending and Paystack live secret is configured, verify server-to-server with Paystack API
      if (record.status === 'pending' && isLivePaystack) {
        const verified = await paystack.verifyTransaction(reference);
        if (verified.isSuccessful && verified.amount >= record.amount) {
          const adminClient = createAdminClient();
          await (adminClient.from('payments') as any)
            .update({
              status: 'successful',
              verified_at: new Date().toISOString(),
            })
            .eq('id', record.id);

          await grantEnrolment({
            userId: user.id,
            courseId: record.course_id,
            paymentId: record.id,
          });

          return {
            status: 'successful',
            courseId: record.course_id,
            courseTitle,
            amount: record.amount,
            currency: record.currency,
            reference,
          };
        }
      }

      return {
        status: record.status === 'failed' ? 'failed' : 'pending',
        courseId: record.course_id,
        courseTitle,
        amount: record.amount,
        currency: record.currency,
        reference,
        isMockMode: !isLivePaystack && Boolean(isMockParam),
      };
    }
  } catch {
    // Fallback below for offline/unconfigured dev mode
  }

  // 2. Graceful dev/demo mode response when Paystack & Supabase keys are not yet configured
  if (!isLivePaystack && isMockParam) {
    return {
      status: 'successful',
      courseId: '11111111-1111-1111-1111-111111111111',
      courseTitle: 'Yorùbá for Beginners: Greetings & Foundations',
      amount: 2500000,
      currency: 'NGN',
      reference,
      isMockMode: true,
      message: 'Simulated Paystack checkout completed in local preview mode.',
    };
  }

  return {
    status: 'pending',
    reference,
    message: 'Payment confirmation is being processed. Please check your dashboard shortly.',
  };
}

export interface PaymentHistoryItem {
  id: string;
  reference: string;
  courseId: string;
  courseTitle: string;
  amount: number;
  currency: string;
  status: string;
  createdAt: string;
  verifiedAt?: string | null;
}

/**
 * Fetches authenticated student's payment & receipt history.
 */
export async function getUserPaymentHistory(userId: string): Promise<PaymentHistoryItem[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('payments')
      .select('id, provider_reference, course_id, amount, currency, status, created_at, verified_at, metadata, courses(title)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error || !data) {
      return [];
    }

    return (data as any[]).map((row) => ({
      id: row.id,
      reference: row.provider_reference,
      courseId: row.course_id,
      courseTitle: row.courses?.title || row.metadata?.courseTitle || 'Yorùbá Course',
      amount: row.amount,
      currency: row.currency,
      status: row.status,
      createdAt: row.created_at,
      verifiedAt: row.verified_at,
    }));
  } catch {
    return [];
  }
}
