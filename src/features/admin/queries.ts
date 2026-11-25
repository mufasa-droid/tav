import { createAdminClient } from '@/lib/supabase/admin';
import { getPublishedCourses } from '@/features/courses/queries';
import type { CourseWithDetails } from '@/types';

export interface AdminStudentItem {
  id: string;
  full_name: string | null;
  role: string;
  created_at: string;
}

export interface AdminEnrolmentItem {
  id: string;
  user_id: string;
  course_id: string;
  status: string;
  granted_by: string | null;
  created_at: string;
  student_name?: string;
  course_title?: string;
}

export interface AdminPaymentItem {
  id: string;
  provider_reference: string;
  amount: number;
  currency: string;
  status: string;
  created_at: string;
  student_name?: string;
  course_title?: string;
}

export interface AdminDashboardData {
  courses: CourseWithDetails[];
  students: AdminStudentItem[];
  enrolments: AdminEnrolmentItem[];
  payments: AdminPaymentItem[];
  metrics: {
    coursesCount: number;
    publishedCount: number;
    draftCount: number;
    studentsCount: number;
    enrolmentsCount: number;
    totalRevenue: number;
  };
}

function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return false;
  if (url.includes('placeholder') || serviceKey.includes('your-service-role')) return false;
  return true;
}

/**
 * Fetches comprehensive admin overview data across courses, students, enrolments, and payments.
 * Gracefully falls back to baseline catalogue data when Supabase credentials are not yet configured.
 */
export async function getAdminDashboardData(): Promise<AdminDashboardData> {
  const baselineCourses = await getPublishedCourses();

  if (!isSupabaseConfigured()) {
    return {
      courses: baselineCourses,
      students: [],
      enrolments: [],
      payments: [],
      metrics: {
        coursesCount: baselineCourses.length,
        publishedCount: baselineCourses.filter((c) => c.status === 'published').length,
        draftCount: baselineCourses.filter((c) => c.status === 'draft').length,
        studentsCount: 0,
        enrolmentsCount: 0,
        totalRevenue: 0,
      },
    };
  }

  try {
    const adminClient = createAdminClient();

    const [coursesRes, studentsRes, enrolmentsRes, paymentsRes] = await Promise.all([
      adminClient
        .from('courses')
        .select('*, modules(*, lessons(*))')
        .order('created_at', { ascending: false }),
      adminClient
        .from('profiles')
        .select('id, full_name, role, created_at')
        .order('created_at', { ascending: false })
        .limit(50),
      adminClient
        .from('enrolments')
        .select('id, user_id, course_id, status, granted_by, created_at, profiles!enrolments_user_id_fkey(full_name), courses(title)')
        .order('created_at', { ascending: false })
        .limit(50),
      adminClient
        .from('payments')
        .select('id, provider_reference, amount, currency, status, created_at, profiles(full_name), courses(title)')
        .order('created_at', { ascending: false })
        .limit(50),
    ]);

    const courses =
      coursesRes.data && coursesRes.data.length > 0
        ? (coursesRes.data as unknown as CourseWithDetails[])
        : baselineCourses;

    const students = (studentsRes.data as unknown as AdminStudentItem[]) || [];

    const enrolments = ((enrolmentsRes.data as any[]) || []).map((row) => ({
      id: row.id,
      user_id: row.user_id,
      course_id: row.course_id,
      status: row.status,
      granted_by: row.granted_by,
      created_at: row.created_at,
      student_name: row.profiles?.full_name || row.user_id.slice(0, 8),
      course_title: row.courses?.title || 'Yorùbá Course',
    }));

    const payments = ((paymentsRes.data as any[]) || []).map((row) => ({
      id: row.id,
      provider_reference: row.provider_reference,
      amount: row.amount,
      currency: row.currency,
      status: row.status,
      created_at: row.created_at,
      student_name: row.profiles?.full_name || 'Student',
      course_title: row.courses?.title || 'Yorùbá Course',
    }));

    const totalRevenue = payments
      .filter((p) => p.status === 'successful')
      .reduce((acc, curr) => acc + curr.amount, 0);

    return {
      courses,
      students,
      enrolments,
      payments,
      metrics: {
        coursesCount: courses.length,
        publishedCount: courses.filter((c) => c.status === 'published').length,
        draftCount: courses.filter((c) => c.status === 'draft').length,
        studentsCount: students.length,
        enrolmentsCount: enrolments.filter((e) => e.status === 'active').length,
        totalRevenue,
      },
    };
  } catch {
    return {
      courses: baselineCourses,
      students: [],
      enrolments: [],
      payments: [],
      metrics: {
        coursesCount: baselineCourses.length,
        publishedCount: baselineCourses.filter((c) => c.status === 'published').length,
        draftCount: baselineCourses.filter((c) => c.status === 'draft').length,
        studentsCount: 0,
        enrolmentsCount: 0,
        totalRevenue: 0,
      },
    };
  }
}

/**
 * Fetches a single course by ID (including drafts and archived courses) for the Admin Curriculum Editor.
 */
export async function getAdminCourseById(courseId: string): Promise<CourseWithDetails | null> {
  const baseline = await getPublishedCourses();
  const fallback = baseline.find((c) => c.id === courseId) || null;

  if (!isSupabaseConfigured()) {
    return fallback;
  }

  try {
    const adminClient = createAdminClient();
    const { data, error } = await adminClient
      .from('courses')
      .select('*, modules(*, lessons(*))')
      .eq('id', courseId)
      .maybeSingle();

    if (error || !data) {
      return fallback;
    }

    return data as unknown as CourseWithDetails;
  } catch {
    return fallback;
  }
}
