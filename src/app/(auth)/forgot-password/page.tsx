'use client';

import * as React from 'react';
import Link from 'next/link';
import { requestPasswordReset } from '@/features/auth/actions';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Loader2, ArrowLeft, MailCheck } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;

    const result = await requestPasswordReset(formData);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    } else {
      setSubmittedEmail(email);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-5 bg-[#F6F0E7]">
      <Card className="w-full max-w-md shadow-[0_4px_24px_rgba(53,37,31,0.06)] border-[#E8D9C9] bg-white">
        {submittedEmail ? (
          <div className="p-8 text-center space-y-4">
            <div className="h-14 w-14 rounded-full bg-[#E8D9C9]/50 text-[#B96549] flex items-center justify-center mx-auto">
              <MailCheck className="h-7 w-7" />
            </div>
            <CardTitle className="text-2xl font-serif font-bold text-[#35251F]">
              Check Your Inbox
            </CardTitle>
            <CardDescription className="text-sm text-[#82745F] leading-relaxed">
              If an account is associated with <strong className="text-[#35251F]">{submittedEmail}</strong>,
              we have sent instructions with a secure link to reset your password.
            </CardDescription>
            <div className="pt-4 space-y-3">
              <Link href="/sign-in" className="block w-full">
                <Button variant="primary" className="w-full">
                  Return to Sign In
                </Button>
              </Link>
              <p className="text-xs text-[#82745F]">
                Remember your password?{' '}
                <Link href="/sign-in" className="text-[#B96549] underline underline-offset-2">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        ) : (
          <>
            <CardHeader className="text-center space-y-3 pb-4">
              <div className="flex justify-center mb-1">
                <Logo size="lg" />
              </div>
              <CardTitle className="text-2xl sm:text-3xl font-serif font-bold text-[#35251F]">
                Reset Your Password
              </CardTitle>
              <CardDescription className="text-sm text-[#82745F]">
                Enter the email address registered with your TAV student account
              </CardDescription>
            </CardHeader>

            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4">
                {error && (
                  <div className="p-3 text-xs leading-relaxed text-red-800 bg-red-50 border border-red-200 rounded-lg">
                    {error}
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#35251F]">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    name="email"
                    required
                    placeholder="student@example.com"
                    autoComplete="email"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  variant="primary"
                  className="w-full h-11 text-sm font-medium mt-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending Link...
                    </>
                  ) : (
                    'Send Password Reset Link'
                  )}
                </Button>
              </CardContent>

              <CardFooter className="flex flex-col space-y-3 border-t border-[#E8D9C9]/50 p-6 pt-4">
                <p className="text-xs text-center text-[#82745F]">
                  Remember your password?{' '}
                  <Link href="/sign-in" className="text-[#B96549] font-medium hover:underline">
                    Back to Sign In
                  </Link>
                </p>
                <div className="pt-1 text-center">
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 text-xs text-[#82745F] hover:text-[#35251F]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> Back to website
                  </Link>
                </div>
              </CardFooter>
            </form>
          </>
        )}
      </Card>
    </div>
  );
}
