import { createAdminClient } from '@/lib/supabase/admin';

export const LESSON_RESOURCES_BUCKET = 'lesson-resources';
export const SIGNED_URL_EXPIRY_SECONDS = 300; // 5 minutes short-lived access

export interface SignedResourceResult {
  signedUrl: string | null;
  isMock: boolean;
  error?: string;
}

function isStorageConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return false;
  if (url.includes('placeholder') || serviceKey.includes('your-service-role')) return false;
  return true;
}

/**
 * Generates a short-lived signed download URL from the private Supabase Storage bucket.
 * Must only be called after server-side entitlement verification.
 */
export async function createSignedResourceUrl(
  storagePath: string,
  downloadFilename?: string
): Promise<SignedResourceResult> {
  const cleanPath = storagePath.replace(/^\/+/, '');
  if (!cleanPath || cleanPath.includes('..')) {
    return { signedUrl: null, isMock: false, error: 'Invalid resource path.' };
  }

  if (!isStorageConfigured()) {
    return { signedUrl: null, isMock: true };
  }

  try {
    const adminClient = createAdminClient();
    const { data, error } = await adminClient.storage
      .from(LESSON_RESOURCES_BUCKET)
      .createSignedUrl(cleanPath, SIGNED_URL_EXPIRY_SECONDS, {
        download: downloadFilename || true,
      });

    if (error || !data?.signedUrl) {
      return {
        signedUrl: null,
        isMock: false,
        error: error?.message || 'Unable to generate signed download URL.',
      };
    }

    return {
      signedUrl: data.signedUrl,
      isMock: false,
    };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Storage signing failed';
    return { signedUrl: null, isMock: false, error: message };
  }
}
