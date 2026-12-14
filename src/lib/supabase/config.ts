/**
 * Public Supabase configuration helper.
 * Supports the new Supabase Publishable Key (`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`)
 * with automatic fallback to legacy `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
 */
export function getSupabasePublicConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
  const publishableKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    'placeholder-publishable-key';

  const isConfigured =
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ) &&
    !url.includes('placeholder') &&
    !url.includes('your-project') &&
    !publishableKey.includes('placeholder') &&
    !publishableKey.includes('your-publishable-key') &&
    !publishableKey.includes('your-anon-key');

  return {
    url,
    publishableKey,
    isConfigured,
  };
}
