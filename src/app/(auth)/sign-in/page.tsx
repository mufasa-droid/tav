'use client';

import * as React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { signIn, signInWithGoogle } from '@/features/auth/actions';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { GoogleIcon } from '@/components/ui/google-icon';
import { Loader2, ArrowLeft } from 'lucide-react';

function SignInContent() {
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirectTo') || searchParams.get('course') || '/dashboard';
  const urlError = searchParams.get('error');

  const [loading, setLoading] = React.useState(false);
  const [googleLoading, setGoogleLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(urlError);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    formData.set('redirectTo', redirectTo.startsWith('/') ? redirectTo : `/${redirectTo}`);

    const result = await signIn(formData);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  }

  async function handleGoogleSignIn() {
    setGoogleLoading(true);
    setError(null);

    const safeTarget = redirectTo.startsWith('/') ? redirectTo : `/${redirectTo}`;
    const result = await signInWithGoogle(safeTarget);
    if (result?.error) {
      setError(result.error);
      setGoogleLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-md shadow-[0_4px_24px_rgba(53,37,31,0.06)] border-[#E8D9C9] bg-white">
      <CardHeader className="text-center space-y-3 pb-4">
        <div className="flex justify-center mb-1">
          <Logo size="lg" />
        </div>
        <CardTitle className="text-2xl sm:text-3xl font-serif font-bold text-[#35251F]">
          Sign In to Your Account
        </CardTitle>
        <CardDescription className="text-sm text-[#82745F]">
          Access your recorded lessons, tone drills, and lifetime curriculum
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
          onClick={handleGoogleSignIn}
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
            or sign in with email
          </span>
        </div>

        {/* Email & Password Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="hidden" name="redirectTo" value={redirectTo} />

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
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-[#35251F]">
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-xs text-[#B96549] hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <Input
              type="password"
              name="password"
              required
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>

          <Button
            type="submit"
            disabled={loading || googleLoading}
            variant="primary"
            className="w-full h-11 text-sm font-medium mt-2"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing in...
              </>
            ) : (
              'Sign In with Email'
            )}
          </Button>
        </form>
      </CardContent>

      <CardFooter className="flex flex-col space-y-3 pt-0 border-t border-[#E8D9C9]/50 p-6">
        <p className="text-xs text-center text-[#82745F]">
          Don&apos;t have an account?{' '}
          <Link
            href={redirectTo ? `/sign-up?redirectTo=${encodeURIComponent(redirectTo)}` : '/sign-up'}
            className="text-[#B96549] font-medium hover:underline"
          >
            Create one now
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

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-5 bg-[#F6F0E7]">
      <React.Suspense
        fallback={
          <div className="h-96 w-full max-w-md bg-white border border-[#E8D9C9] rounded-2xl animate-pulse" />
        }
      >
        <SignInContent />
      </React.Suspense>
    </div>
  );
}
