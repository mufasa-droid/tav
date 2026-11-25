import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';

/**
 * Checks whether a student has an active lifetime enrolment for a course.
 * Under TAV Language Hub policy, all purchased courses provide perpetual lifetime access.
 */
export async function isUserEnrolled(userId: string, courseId: string): Promise<boolean> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('enrolments')
      .select('id, status')
      .eq('user_id', userId)
      .eq('course_id', courseId)
      .eq('status', 'active')
      .maybeSingle();

    const record = data as { id?: string; status?: string } | null;
    if (error || !record) {
      return false;
    }

    return record.status === 'active';
  } catch {
    return false;
  }
}

/**
 * Provisions a perpetual lifetime enrolment for a student upon verified payment or administrative grant.
 */
export async function grantEnrolment({
  userId,
  courseId,
  paymentId,
  grantedBy,
}: {
  userId: string;
  courseId: string;
  paymentId?: string;
  grantedBy?: string;
}) {
  const adminClient = createAdminClient();

  const { data, error } = await (adminClient.from('enrolments') as any)
    .upsert(
      {
        user_id: userId,
        course_id: courseId,
        payment_id: paymentId || null,
        status: 'active',
        starts_at: new Date().toISOString(),
        granted_by: grantedBy || null,
      },
      { onConflict: 'user_id,course_id' }
    )
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to grant enrolment: ${error.message}`);
  }

  return data;
}

export async function getUserEnrolments(userId: string) {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('enrolments')
      .select('*, courses(*)')
      .eq('user_id', userId)
      .eq('status', 'active');

    if (error) {
      return [];
    }
    return (data as any[]) || [];
  } catch {
    return [];
  }
}
