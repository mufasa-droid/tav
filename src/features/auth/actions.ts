'use server';

import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import {
  signInSchema,
  signUpSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from '@/lib/validation';

function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return false;
  if (url.includes('placeholder') || anonKey.includes('placeholder')) return false;
  return true;
}

const UNCONFIGURED_NOTICE =
  'Supabase credentials are not yet configured in .env.local. Please add your live Supabase project URL and Anon Key to test live authentication.';

/**
 * Signs in a user using email and password.
 */
export async function signIn(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const redirectTo = (formData.get('redirectTo') as string) || '/dashboard';

  const validated = signInSchema.safeParse({ email, password });
  if (!validated.success) {
    return { error: validated.error.issues[0]?.message };
  }

  if (!isSupabaseConfigured()) {
    return { error: UNCONFIGURED_NOTICE };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: error.message };
  }

  redirect(redirectTo);
}

/**
 * Registers a new student account.
 */
export async function signUp(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const fullName = formData.get('fullName') as string;
  const redirectTo = (formData.get('redirectTo') as string) || '/dashboard';

  const validated = signUpSchema.safeParse({ email, password, fullName });
  if (!validated.success) {
    return { error: validated.error.issues[0]?.message };
  }

  if (!isSupabaseConfigured()) {
    return { error: UNCONFIGURED_NOTICE };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  });

  if (error) {
    return { error: error.message };
  }

  // If Supabase has email confirmation enabled, session is null until verified
  if (data.user && !data.session) {
    return {
      success: true,
      requiresConfirmation: true,
      email,
    };
  }

  redirect(redirectTo);
}

/**
 * Initiates Google OAuth sign-in flow.
 */
export async function signInWithGoogle(targetRedirect = '/dashboard') {
  if (!isSupabaseConfigured()) {
    return { error: UNCONFIGURED_NOTICE };
  }

  const supabase = await createClient();
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const callbackUrl = `${appUrl}/auth/callback?next=${encodeURIComponent(targetRedirect)}`;

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: callbackUrl,
    },
  });

  if (error) {
    return { error: error.message };
  }

  if (data?.url) {
    redirect(data.url);
  }

  return { error: 'Failed to generate Google authentication URL.' };
}

/**
 * Sends a password reset email.
 */
export async function requestPasswordReset(formData: FormData) {
  const email = formData.get('email') as string;

  const validated = forgotPasswordSchema.safeParse({ email });
  if (!validated.success) {
    return { error: validated.error.issues[0]?.message };
  }

  if (!isSupabaseConfigured()) {
    return { error: UNCONFIGURED_NOTICE };
  }

  const supabase = await createClient();
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const callbackUrl = `${appUrl}/auth/callback?next=/reset-password`;

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: callbackUrl,
  });

  if (error) {
    return { error: error.message };
  }

  return {
    success: true,
    message:
      'If an account exists with this email address, password reset instructions have been sent.',
  };
}

/**
 * Updates a user's password following an authenticated recovery session.
 */
export async function updatePassword(formData: FormData) {
  const password = formData.get('password') as string;
  const confirmPassword = formData.get('confirmPassword') as string;

  const validated = resetPasswordSchema.safeParse({ password, confirmPassword });
  if (!validated.success) {
    return { error: validated.error.issues[0]?.message };
  }

  if (!isSupabaseConfigured()) {
    return { error: UNCONFIGURED_NOTICE };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({
    password,
  });

  if (error) {
    return { error: error.message };
  }

  redirect('/dashboard');
}

/**
 * Signs out the current user and clears session cookies.
 */
export async function signOut() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect('/');
}
