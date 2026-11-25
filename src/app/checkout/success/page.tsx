import Link from 'next/link';
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  PlayCircle,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import { verifyCheckoutReturn } from '@/features/payments/actions';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';

export const dynamic = 'force-dynamic';

interface CheckoutSuccessPageProps {
  searchParams: Promise<{ reference?: string; trxref?: string; mock_payment?: string }>;
}

export default async function CheckoutSuccessPage({ searchParams }: CheckoutSuccessPageProps) {
  const { reference, trxref, mock_payment } = await searchParams;
  const activeReference = reference || trxref || '';
  const isMock = mock_payment === 'true';

  const verification = await verifyCheckoutReturn(activeReference, isMock);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F0E7] text-[#35251F]">
      <Header />

      <main className="flex-1 flex items-center justify-center py-16 px-5">
        <Container width="default" className="max-w-xl">
          <div className="rounded-2xl border border-[#E8D9C9] bg-white p-8 sm:p-12 shadow-[0_4px_24px_rgba(53,37,31,0.06)] text-center space-y-6">
            {verification.status === 'successful' && (
              <>
                <div className="h-16 w-16 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto border border-emerald-200">
                  <CheckCircle2 className="h-8 w-8" />
                </div>

                <div className="space-y-2">
                  <Badge variant="secondary" className="text-[11px] uppercase tracking-wider">
                    Lifetime Access Granted
                  </Badge>
                  <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#35251F]">
                    Ẹ kú àbọ̀! Enrolment Confirmed
                  </h1>
                  <p className="text-sm text-[#82745F] leading-relaxed">
                    Your payment has been verified and you now have perpetual lifetime access to{' '}
                    <strong className="text-[#35251F]">{verification.courseTitle}</strong>.
                  </p>
                </div>

                {/* Receipt Summary */}
                <div className="rounded-xl bg-[#F6F0E7]/70 border border-[#E8D9C9] p-5 text-left space-y-2.5 text-xs">
                  {verification.reference && (
                    <div className="flex items-center justify-between">
                      <span className="text-[#82745F]">Payment Reference</span>
                      <span className="font-mono font-semibold text-[#35251F]">
                        {verification.reference}
                      </span>
                    </div>
                  )}
                  {verification.amount !== undefined && verification.currency && (
                    <div className="flex items-center justify-between">
                      <span className="text-[#82745F]">Amount Paid</span>
                      <span className="font-serif font-bold text-[#35251F] text-sm">
                        {formatCurrency(verification.amount, verification.currency)}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-[#82745F]">Access Duration</span>
                    <span className="font-medium text-[#B96549]">Perpetual Lifetime</span>
                  </div>
                </div>

                {verification.isMockMode && (
                  <p className="text-[11px] text-[#82745F] bg-[#E8D9C9]/30 p-3 rounded-lg border border-[#E8D9C9]">
                    Local Preview Mode: Live Paystack keys are not configured in `.env.local`, so
                    this confirmation reflects simulated checkout.
                  </p>
                )}

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Link
                    href={`/learn/${verification.courseId || '11111111-1111-1111-1111-111111111111'}`}
                    className="flex-1"
                  >
                    <Button variant="primary" size="lg" className="w-full gap-2">
                      <PlayCircle className="h-4 w-4" /> Start Learning Now
                    </Button>
                  </Link>
                  <Link href="/dashboard" className="flex-1">
                    <Button variant="outline" size="lg" className="w-full gap-2 border-[#E8D9C9]">
                      Go to Dashboard <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </>
            )}

            {verification.status === 'pending' && (
              <>
                <div className="h-16 w-16 rounded-full bg-[#E8D9C9]/60 text-[#B96549] flex items-center justify-center mx-auto">
                  <Clock className="h-8 w-8" />
                </div>
                <div className="space-y-2">
                  <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#35251F]">
                    Confirming Your Payment
                  </h1>
                  <p className="text-sm text-[#82745F] leading-relaxed">
                    We are awaiting final confirmation from Paystack for reference{' '}
                    <span className="font-mono text-[#35251F]">{activeReference}</span>. Once
                    confirmed, your course will unlock automatically in your dashboard.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Link
                    href={`/checkout/success?reference=${encodeURIComponent(activeReference)}`}
                    className="flex-1"
                  >
                    <Button variant="primary" size="lg" className="w-full gap-2">
                      <RefreshCw className="h-4 w-4" /> Refresh Status
                    </Button>
                  </Link>
                  <Link href="/dashboard" className="flex-1">
                    <Button variant="outline" size="lg" className="w-full border-[#E8D9C9]">
                      Return to Dashboard
                    </Button>
                  </Link>
                </div>
              </>
            )}

            {(verification.status === 'failed' || verification.status === 'not_found') && (
              <>
                <div className="h-16 w-16 rounded-full bg-red-50 text-red-700 flex items-center justify-center mx-auto border border-red-200">
                  <AlertCircle className="h-8 w-8" />
                </div>
                <div className="space-y-2">
                  <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#35251F]">
                    Payment Verification Incomplete
                  </h1>
                  <p className="text-sm text-[#82745F] leading-relaxed">
                    {verification.message ||
                      'This transaction could not be confirmed. No course access was granted and you have not been enrolled.'}
                  </p>
                </div>
                <div className="pt-2">
                  <Link href="/courses">
                    <Button variant="primary" size="lg" className="w-full">
                      Return to Course Catalogue
                    </Button>
                  </Link>
                </div>
              </>
            )}

            {verification.status === 'unauthenticated' && (
              <>
                <div className="h-16 w-16 rounded-full bg-[#E8D9C9]/60 text-[#B96549] flex items-center justify-center mx-auto">
                  <ShieldCheck className="h-8 w-8" />
                </div>
                <div className="space-y-2">
                  <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#35251F]">
                    Sign In to Confirm Enrolment
                  </h1>
                  <p className="text-sm text-[#82745F] leading-relaxed">
                    Please sign in to your student account to view your payment receipt and access
                    your enrolled course.
                  </p>
                </div>
                <div className="pt-2">
                  <Link
                    href={`/sign-in?redirectTo=${encodeURIComponent(`/checkout/success?reference=${activeReference}`)}`}
                  >
                    <Button variant="primary" size="lg" className="w-full">
                      Sign In to Continue
                    </Button>
                  </Link>
                </div>
              </>
            )}
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
