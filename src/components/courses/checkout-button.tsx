'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { initializeCourseCheckout } from '@/features/payments/actions';
import { ShieldCheck, Loader2 } from 'lucide-react';

interface CheckoutButtonProps {
  courseId: string;
  courseSlug?: string;
  priceFormatted: string;
}

export function CheckoutButton({ courseId, courseSlug, priceFormatted }: CheckoutButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function handleCheckout() {
    setLoading(true);
    setError(null);

    try {
      const res = await initializeCourseCheckout(courseId, courseSlug);

      if (res.redirectTo) {
        router.push(res.redirectTo);
        return;
      }

      if (res.error) {
        setError(res.error);
        return;
      }

      if (res.authorizationUrl) {
        // Redirect to Paystack secure checkout
        window.location.href = res.authorizationUrl;
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Checkout failed';
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full space-y-2.5">
      <Button
        onClick={handleCheckout}
        disabled={loading}
        variant="primary"
        size="lg"
        className="w-full text-base font-medium shadow-sm hover:shadow"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Preparing Secure Checkout...
          </>
        ) : (
          `Enrol Now for ${priceFormatted}`
        )}
      </Button>

      {error && <p className="text-xs text-red-700 text-center font-medium">{error}</p>}

      <div className="flex items-center justify-center gap-1.5 text-xs text-[#82745F] pt-1">
        <ShieldCheck className="h-3.5 w-3.5 text-[#B96549]" />
        <span>Instant lifetime access after Paystack server verification</span>
      </div>
    </div>
  );
}
