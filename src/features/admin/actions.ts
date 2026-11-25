'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { grantEnrolment } from '@/features/enrolments/service';
import {
  courseInputSchema,
  moduleInputSchema,
  lessonInputSchema,
  manualEnrolmentSchema,
} from '@/lib/validation';

function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return false;
  if (url.includes('placeholder') || serviceKey.includes('your-service-role')) return false;
  return true;
}

const UNCONFIGURED_MSG =
  'Live Supabase service-role credentials are not yet configured in .env.local. Configure your keys to persist admin changes.';

export async function checkIsAdmin(): Promise<boolean> {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return false;

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .maybeSingle();

    const profileRecord = profile as { role?: string } | null;
    return profileRecord?.role === 'admin';
  } catch {
    return false;
  }
}

/**
 * Enforces server-side admin verification for all CMS mutations.
 */
async function requireAdmin(): Promise<{ userId: string } | { error: string }> {
  if (!isSupabaseConfigured()) {
    return { error: UNCONFIGURED_MSG };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Authentication required.' };
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle();

  const record = profile as { role?: string } | null;
  if (!record || record.role !== 'admin') {
    return { error: 'Forbidden: Administrator privileges are required.' };
  }

  return { userId: user.id };
}

export async function getAdminOverview() {
  if (!isSupabaseConfigured()) {
    return {
      coursesCount: 2,
      studentsCount: 0,
      enrolmentsCount: 0,
      totalRevenue: 0,
    };
  }

  const adminClient = createAdminClient();

  const [coursesRes, studentsRes, enrolmentsRes, paymentsRes] = await Promise.all([
    adminClient.from('courses').select('id, title, status, price_amount'),
    adminClient.from('profiles').select('id, full_name, role'),
    adminClient.from('enrolments').select('id, status, created_at'),
    adminClient.from('payments').select('id, amount, status, created_at'),
  ]);

  const payments = (paymentsRes.data as Array<{ amount: number; status: string }> | null) || [];

  return {
    coursesCount: coursesRes.data?.length || 2,
    studentsCount: studentsRes.data?.length || 0,
    enrolmentsCount: enrolmentsRes.data?.length || 0,
    totalRevenue: payments
      .filter((p) => p.status === 'successful')
      .reduce((acc, curr) => acc + curr.amount, 0),
  };
}

/**
 * Creates a new course in `draft` status.
 */
export async function createCourseDraft(formData: FormData) {
  const auth = await requireAdmin();
  if ('error' in auth) return { error: auth.error };

  const priceNaira = Number(formData.get('price_naira') || 0);
  const parsed = courseInputSchema.safeParse({
    title: formData.get('title'),
    slug: formData.get('slug'),
    short_description: formData.get('short_description') || undefined,
    description: formData.get('description') || undefined,
    level: formData.get('level') || 'beginner',
    price_amount: Math.round(priceNaira * 100), // convert to minor currency units (kobo)
    currency: 'NGN',
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || 'Invalid course details.' };
  }

  const adminClient = createAdminClient();
  const { data, error } = await (adminClient.from('courses') as any)
    .insert({
      ...parsed.data,
      status: 'draft',
      created_by: auth.userId,
    })
    .select('id')
    .single();

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/admin');
  revalidatePath('/courses');
  return { success: true, courseId: (data as { id: string }).id };
}

/**
 * Updates course metadata.
 */
export async function updateCourse(courseId: string, formData: FormData) {
  const auth = await requireAdmin();
  if ('error' in auth) return { error: auth.error };

  const priceNaira = Number(formData.get('price_naira') || 0);
  const parsed = courseInputSchema.safeParse({
    title: formData.get('title'),
    slug: formData.get('slug'),
    short_description: formData.get('short_description') || undefined,
    description: formData.get('description') || undefined,
    level: formData.get('level') || 'beginner',
    price_amount: Math.round(priceNaira * 100),
    currency: 'NGN',
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || 'Invalid course details.' };
  }

  const adminClient = createAdminClient();
  const { error } = await (adminClient.from('courses') as any)
    .update({
      ...parsed.data,
      updated_at: new Date().toISOString(),
    })
    .eq('id', courseId);

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/admin');
  revalidatePath(`/admin/courses/${courseId}`);
  revalidatePath('/courses');
  revalidatePath('/');
  return { success: true };
}

/**
 * Transitions a course between draft, published, and archived states.
 */
export async function setCourseStatus(
  courseId: string,
  status: 'draft' | 'published' | 'archived'
) {
  const auth = await requireAdmin();
  if ('error' in auth) return { error: auth.error };

  const adminClient = createAdminClient();
  const { error } = await (adminClient.from('courses') as any)
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', courseId);

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/admin');
  revalidatePath(`/admin/courses/${courseId}`);
  revalidatePath('/courses');
  revalidatePath('/');
  return { success: true };
}

/**
 * Adds a new curriculum module to a course.
 */
export async function createModule(formData: FormData) {
  const auth = await requireAdmin();
  if ('error' in auth) return { error: auth.error };

  const parsed = moduleInputSchema.safeParse({
    course_id: formData.get('course_id'),
    title: formData.get('title'),
    description: formData.get('description') || undefined,
    sort_order: Number(formData.get('sort_order') || 1),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || 'Invalid module details.' };
  }

  const adminClient = createAdminClient();
  const { error } = await (adminClient.from('modules') as any).insert(parsed.data);

  if (error) {
    return { error: error.message };
  }

  revalidatePath(`/admin/courses/${parsed.data.course_id}`);
  revalidatePath('/courses');
  return { success: true };
}

/**
 * Deletes a curriculum module.
 */
export async function deleteModule(moduleId: string, courseId: string) {
  const auth = await requireAdmin();
  if ('error' in auth) return { error: auth.error };

  const adminClient = createAdminClient();
  const { error } = await adminClient.from('modules').delete().eq('id', moduleId);

  if (error) {
    return { error: error.message };
  }

  revalidatePath(`/admin/courses/${courseId}`);
  return { success: true };
}

/**
 * Adds a new lesson to a curriculum module.
 */
export async function createLesson(courseId: string, formData: FormData) {
  const auth = await requireAdmin();
  if ('error' in auth) return { error: auth.error };

  const durationInput = formData.get('duration_seconds');
  const parsed = lessonInputSchema.safeParse({
    module_id: formData.get('module_id'),
    title: formData.get('title'),
    lesson_type: formData.get('lesson_type') || 'video',
    body: formData.get('body') || undefined,
    video_asset_id: formData.get('video_asset_id') || undefined,
    duration_seconds: durationInput ? Number(durationInput) : undefined,
    is_preview: formData.get('is_preview') === 'true',
    sort_order: Number(formData.get('sort_order') || 1),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || 'Invalid lesson details.' };
  }

  const adminClient = createAdminClient();
  const { error } = await (adminClient.from('lessons') as any).insert({
    ...parsed.data,
    status: 'published',
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath(`/admin/courses/${courseId}`);
  revalidatePath('/courses');
  return { success: true };
}

/**
 * Deletes a lesson.
 */
export async function deleteLesson(lessonId: string, courseId: string) {
  const auth = await requireAdmin();
  if ('error' in auth) return { error: auth.error };

  const adminClient = createAdminClient();
  const { error } = await adminClient.from('lessons').delete().eq('id', lessonId);

  if (error) {
    return { error: error.message };
  }

  revalidatePath(`/admin/courses/${courseId}`);
  return { success: true };
}

/**
 * Manually grants perpetual lifetime course access to a student, recording `granted_by` for auditability.
 */
export async function grantManualEnrolment(formData: FormData) {
  const auth = await requireAdmin();
  if ('error' in auth) return { error: auth.error };

  const parsed = manualEnrolmentSchema.safeParse({
    user_id: formData.get('user_id'),
    course_id: formData.get('course_id'),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || 'Invalid enrolment request.' };
  }

  try {
    await grantEnrolment({
      userId: parsed.data.user_id,
      courseId: parsed.data.course_id,
      grantedBy: auth.userId,
    });

    revalidatePath('/admin');
    revalidatePath('/dashboard');
    return { success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to grant enrolment.';
    return { error: message };
  }
}

/**
 * Revokes an enrolment's active access.
 */
export async function revokeEnrolment(enrolmentId: string) {
  const auth = await requireAdmin();
  if ('error' in auth) return { error: auth.error };

  const adminClient = createAdminClient();
  const { error } = await (adminClient.from('enrolments') as any)
    .update({
      status: 'revoked',
      updated_at: new Date().toISOString(),
    })
    .eq('id', enrolmentId);

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/admin');
  revalidatePath('/dashboard');
  return { success: true };
}
