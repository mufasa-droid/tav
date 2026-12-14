import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database';
import { getSupabasePublicConfig } from './config';

/**
 * Resolves server-only Supabase admin configuration.
 * Supports the new Supabase Secret Key (`SUPABASE_SECRET_KEY`)
 * with automatic fallback to legacy `SUPABASE_SERVICE_ROLE_KEY`.
 */
export function getSupabaseAdminConfig() {
  const { url } = getSupabasePublicConfig();
  const secretKey =
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    'placeholder-secret-key';

  const isConfigured =
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY) &&
    !url.includes('placeholder') &&
    !url.includes('your-project') &&
    !secretKey.includes('placeholder') &&
    !secretKey.includes('your-secret-key') &&
    !secretKey.includes('your-service-role');

  return {
    url,
    secretKey,
    isConfigured,
  };
}

/**
 * Elevated Supabase client (Secret / Service-Role key).
 * Server-only. Bypasses Row Level Security (RLS) for trusted backend operations
 * such as payment webhooks, admin sync, and entitlement provisioning.
 */
export function createAdminClient() {
  const { url, secretKey } = getSupabaseAdminConfig();

  return createClient<Database>(url, secretKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
