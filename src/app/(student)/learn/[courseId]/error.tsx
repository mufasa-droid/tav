'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowLeft, RefreshCw, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LearnCourseError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error('Course player error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#F6F0E7] flex items-center justify-center p-6">
      <div className="rounded-2xl border border-[#E8D9C9] bg-white p-8 sm:p-12 text-center max-w-md mx-auto space-y-4 shadow-sm">
        <div className="h-14 w-14 rounded-full bg-red-50 text-red-700 flex items-center justify-center mx-auto">
          <AlertCircle className="h-7 w-7" />
        </div>
        <h2 className="text-2xl font-serif font-bold text-[#35251F]">
          Lesson Could Not Be Loaded
        </h2>
        <p className="text-xs sm:text-sm text-[#82745F] leading-relaxed">
          An error occurred while loading this lesson or verifying your course entitlement.
          Please try refreshing or returning to your dashboard.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button onClick={() => reset()} variant="outline" size="sm" className="gap-2 w-full sm:w-auto">
            <RefreshCw className="h-3.5 w-3.5" /> Try Again
          </Button>
          <Link href="/dashboard" className="w-full sm:w-auto">
            <Button variant="primary" size="sm" className="gap-2 w-full">
              <ArrowLeft className="h-3.5 w-3.5" /> Return to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
