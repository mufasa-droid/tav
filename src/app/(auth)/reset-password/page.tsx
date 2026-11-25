'use client';

import * as React from 'react';
import Link from 'next/link';
import { updatePassword } from '@/features/auth/actions';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Loader2, ArrowLeft, KeyRound } from 'lucide-react';

export default function ResetPasswordPage() {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const password = formData.get('password') as string;
    const confirmPassword = formData.get('confirmPassword') as string;

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      setLoading(false);
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      setLoading(false);
      return;
    }

    const result = await updatePassword(formData);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-5 bg-[#F6F0E7]">
      <Card className="w-full max-w-md shadow-[0_4px_24px_rgba(53,37,31,0.06)] border-[#E8D9C9] bg-white">
        <CardHeader className="text-center space-y-3 pb-4">
          <div className="flex justify-center mb-1">
            <Logo size="lg" />
          </div>
          <div className="h-12 w-12 rounded-full bg-[#E8D9C9]/50 text-[#B96549] flex items-center justify-center mx-auto">
            <KeyRound className="h-6 w-6" />
          </div>
          <CardTitle className="text-2xl sm:text-3xl font-serif font-bold text-[#35251F]">
            Set New Password
          </CardTitle>
          <CardDescription className="text-sm text-[#82745F]">
            Please enter and confirm your new secure password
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
                New Password
              </label>
              <Input
                type="password"
                name="password"
                required
                placeholder="At least 8 characters"
                autoComplete="new-password"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#35251F]">
                Confirm New Password
              </label>
              <Input
                type="password"
                name="confirmPassword"
                required
                placeholder="Re-enter your password"
                autoComplete="new-password"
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
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Updating Password...
                </>
              ) : (
                'Update Password & Continue'
              )}
            </Button>
          </CardContent>

          <CardFooter className="flex flex-col space-y-3 border-t border-[#E8D9C9]/50 p-6 pt-4">
            <div className="text-center">
              <Link
                href="/sign-in"
                className="inline-flex items-center gap-1.5 text-xs text-[#82745F] hover:text-[#35251F]"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Return to Sign In
              </Link>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
