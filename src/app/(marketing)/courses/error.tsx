'use client';

import * as React from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';

export default function CoursesError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error('Course Catalogue Error:', error);
  }, [error]);

  return (
    <div className="bg-[#F6F0E7] text-[#35251F] min-h-screen py-24 flex items-center">
      <Container width="narrow">
        <div className="rounded-2xl border border-[#E8D9C9] bg-white p-12 text-center space-y-5 shadow-sm max-w-md mx-auto">
          <div className="h-14 w-14 rounded-full bg-red-100 text-red-700 flex items-center justify-center mx-auto">
            <AlertTriangle className="h-7 w-7" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-[#35251F]">
            Unable to Load Catalogue
          </h2>
          <p className="text-sm text-[#82745F] leading-relaxed">
            We encountered a temporary issue retrieving the course catalogue. Please try refreshing or return to the home page.
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button onClick={() => reset()} variant="primary" size="sm" className="w-full sm:w-auto gap-2">
              <RefreshCw className="h-4 w-4" /> Try Again
            </Button>
            <Link href="/" className="w-full sm:w-auto">
              <Button variant="outline" size="sm" className="w-full sm:w-auto gap-2">
                <Home className="h-4 w-4" /> Return Home
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
