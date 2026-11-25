'use client';

import * as React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { signUp, signInWithGoogle } from '@/features/auth/actions';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { GoogleIcon } from '@/components/ui/google-icon';
import { Loader2, ArrowLeft, MailCheck, ShieldCheck } from 'lucide-react';

function SignUpContent() {
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirectTo') || searchParams.get('course') || '/dashboard';

  const [loading, setLoading] = React.useState(false);
  const [googleLoading, setGoogleLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [confirmationEmail, setConfirmationEmail] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    formData.set('redirectTo', redirectTo.startsWith('/') ? redirectTo : `/${redirectTo}`);

    const result = await signUp(formData);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    } else if (result?.requiresConfirmation && result.email) {
      setConfirmationEmail(result.email);
      setLoading(false);
    }
  }

  async function handleGoogleSignUp() {
    setGoogleLoading(true);
    setError(null);

    const safeTarget = redirectTo.startsWith('/') ? redirectTo : `/${redirectTo}`;
    const result = await signInWithGoogle(safeTarget);
    if (result?.error) {
      setError(result.error);
      setGoogleLoading(false);
    }
  }

  // If email verification is required by Supabase, show this state
  if (confirmationEmail) {
    return (
      <Card className="w-full max-w-md shadow-[0_4px_24px_rgba(53,37,31,0.06)] border-[#E8D9C9] bg-white text-center p-6">
        <div className="h-14 w-14 rounded-full bg-[#E8D9C9]/50 text-[#B96549] flex items-center justify-center mx-auto mb-4">
          <MailCheck className="h-7 w-7" />
        </div>
        <CardTitle className="text-2xl font-serif font-bold text-[#35251F]">
          Confirm Your Email
        </CardTitle>
        <CardDescription className="text-sm text-[#82745F] mt-2 leading-relaxed">
          We sent a verification link to <strong className="text-[#35251F]">{confirmationEmail}</strong>.
          Please click the link in your email to activate your account and start learning Yorùbá.
        </CardDescription>
        <div className="mt-8 space-y-3">
          <Link href="/sign-in" className="block w-full">
            <Button variant="primary" className="w-full">
              Proceed to Sign In
            </Button>
          </Link>
          <div className="text-xs text-[#82745F]">
            Didn&apos;t receive the email? Check your spam folder or try again in a few minutes.
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md shadow-[0_4px_24px_rgba(53,37,31,0.06)] border-[#E8D9C9] bg-white">
      <CardHeader className="text-center space-y-3 pb-4">
        <div className="flex justify-center mb-1">
          <Logo size="lg" />
        </div>
        <CardTitle className="text-2xl sm:text-3xl font-serif font-bold text-[#35251F]">
          Create Your Account
        </CardTitle>
        <CardDescription className="text-sm text-[#82745F]">
          Begin your Yorùbá learning journey with perpetual lifetime access
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {error && (
          <div className="p-3 text-xs leading-relaxed text-red-800 bg-red-50 border border-red-200 rounded-lg">
            {error}
          </div>
        )}

        {/* Google OAuth Button */}
        <Button
          type="button"
          onClick={handleGoogleSignUp}
          disabled={googleLoading || loading}
          variant="outline"
          className="w-full border-[#E8D9C9] bg-white hover:bg-[#F6F0E7] text-[#35251F] font-medium h-11 gap-2.5 shadow-sm"
        >
          {googleLoading ? (
            <Loader2 className="h-4 w-4 animate-spin text-[#B96549]" />
          ) : (
            <GoogleIcon className="h-4 w-4" />
          )}
          <span>Continue with Google</span>
        </Button>

        {/* Divider */}
        <div className="relative flex items-center justify-center py-2">
          <div className="w-full border-t border-[#E8D9C9]" />
          <span className="absolute bg-white px-3 text-[11px] uppercase tracking-wider text-[#82745F]">
            or register with email
          </span>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="hidden" name="redirectTo" value={redirectTo} />

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#35251F]">
              Full Name
            </label>
            <Input
              type="text"
              name="fullName"
              required
              placeholder="Adébáyọ̀ Ọlátúnjí"
              autoComplete="name"
            />
          </div>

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

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#35251F]">
              Password
            </label>
            <Input
              type="password"
              name="password"
              required
              placeholder="At least 6 characters"
              autoComplete="new-password"
            />
          </div>

          <div className="flex items-center gap-2 pt-1 text-xs text-[#82745F]">
            <ShieldCheck className="h-4 w-4 text-[#B96549] shrink-0" />
            <span>Lifetime access granted to purchased courses</span>
          </div>

          <Button
            type="submit"
            disabled={loading || googleLoading}
            variant="primary"
            className="w-full h-11 text-sm font-medium mt-2"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating account...
              </>
            ) : (
              'Create Account with Email'
            )}
          </Button>
        </form>
      </CardContent>

      <CardFooter className="flex flex-col space-y-3 pt-0 border-t border-[#E8D9C9]/50 p-6">
        <p className="text-xs text-center text-[#82745F]">
          Already have an account?{' '}
          <Link
            href={redirectTo ? `/sign-in?redirectTo=${encodeURIComponent(redirectTo)}` : '/sign-in'}
            className="text-[#B96549] font-medium hover:underline"
          >
            Sign in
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
    </Card>
  );
}

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-5 bg-[#F6F0E7]">
      <React.Suspense
        fallback={
          <div className="h-96 w-full max-w-md bg-white border border-[#E8D9C9] rounded-2xl animate-pulse" />
        }
      >
        <SignUpContent />
      </React.Suspense>
    </div>
  );
}
