import { createClient } from '@/lib/supabase/server';
import { isUserEnrolled } from '@/features/enrolments/service';
import { getCourseBySlug, getPublishedCourses } from '@/features/courses/queries';

export interface LessonProgressRecord {
  lesson_id: string;
  status: 'not_started' | 'in_progress' | 'completed';
  completed_at: string | null;
  last_position_seconds: number;
}

export interface EnrolledCourseProgress {
  courseId: string;
  slug: string;
  title: string;
  shortDescription: string;
  level: string;
  thumbnailPath: string;
  totalLessons: number;
  completedLessons: number;
  progressPercentage: number;
  lastAccessedLessonId?: string;
  enrolledAt: string;
}

/**
 * Calculates completion percentage between 0 and 100.
 */
export function calculateProgressPercentage(completed: number, total: number): number {
  if (total <= 0) return 0;
  const pct = Math.round((completed / total) * 100);
  return Math.min(100, Math.max(0, pct));
}

/**
 * Fetches user's progress records for all lessons in a course.
 */
export async function getUserCourseProgress(
  userId: string,
  courseId: string
): Promise<Map<string, LessonProgressRecord>> {
  const progressMap = new Map<string, LessonProgressRecord>();
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('lesson_progress')
      .select('lesson_id, status, completed_at, last_position_seconds')
      .eq('user_id', userId);

    if (!error && data) {
      for (const row of data as any[]) {
        progressMap.set(row.lesson_id, {
          lesson_id: row.lesson_id,
          status: row.status,
          completed_at: row.completed_at,
          last_position_seconds: row.last_position_seconds || 0,
        });
      }
    }
  } catch {
    // Return empty map on error or offline mode
  }
  return progressMap;
}

/**
 * Retrieves curriculum details for a course including modules, lessons,
 * and user completion status for each lesson.
 */
export async function getCurriculumWithProgress(courseIdOrSlug: string, userId?: string) {
  const publishedCourses = await getPublishedCourses();
  const matchedCourse = publishedCourses.find(
    (c) => c.id === courseIdOrSlug || c.slug === courseIdOrSlug
  );

  const fallbackCourse = matchedCourse || publishedCourses[0];
  const courseId = fallbackCourse?.id || courseIdOrSlug;

  const progressMap = userId
    ? await getUserCourseProgress(userId, courseId)
    : new Map<string, LessonProgressRecord>();

  const modules = fallbackCourse?.modules || [];
  let totalLessons = 0;
  let completedLessons = 0;
  let firstUncompletedLessonId: string | undefined;

  const modulesWithProgress = modules.map((mod) => {
    const lessons = (mod.lessons || []).map((les) => {
      totalLessons += 1;
      const progress = progressMap.get(les.id);
      const isCompleted = progress?.status === 'completed';

      if (isCompleted) {
        completedLessons += 1;
      } else if (!firstUncompletedLessonId) {
        firstUncompletedLessonId = les.id;
      }

      return {
        ...les,
        isCompleted,
        lastPosition: progress?.last_position_seconds || 0,
      };
    });

    return {
      ...mod,
      lessons,
    };
  });

  const progressPercentage = calculateProgressPercentage(completedLessons, totalLessons);
  const nextLessonId = firstUncompletedLessonId || modules[0]?.lessons[0]?.id || 'les-1';

  return {
    course: fallbackCourse,
    modules: modulesWithProgress,
    totalLessons,
    completedLessons,
    progressPercentage,
    nextLessonId,
  };
}

/**
 * Fetches all enrolled courses for a student with calculated progress metrics.
 * If user has no active database enrolments, provides demo access to the foundational course
 * so learners can experience the curriculum immediately.
 */
export async function getStudentDashboardData(userId: string) {
  const published = await getPublishedCourses();
  let userEnrolledCourses: EnrolledCourseProgress[] = [];

  try {
    const supabase = await createClient();
    const { data: enrolments, error } = await supabase
      .from('enrolments')
      .select('*, courses(*)')
      .eq('user_id', userId)
      .eq('status', 'active');

    if (!error && enrolments && enrolments.length > 0) {
      for (const enr of enrolments as any[]) {
        const course = enr.courses;
        if (!course) continue;

        const curriculum = await getCurriculumWithProgress(course.id, userId);
        userEnrolledCourses.push({
          courseId: course.id,
          slug: course.slug,
          title: course.title,
          shortDescription: course.short_description || course.description || '',
          level: course.level,
          thumbnailPath: course.thumbnail_path || '/images/yoruba-beginners.svg',
          totalLessons: curriculum.totalLessons,
          completedLessons: curriculum.completedLessons,
          progressPercentage: curriculum.progressPercentage,
          lastAccessedLessonId: curriculum.nextLessonId,
          enrolledAt: enr.created_at,
        });
      }
    }
  } catch {
    // Fall back to baseline courses below
  }

  // If no enrolled courses found in DB (e.g. unseeded Supabase or demo learner),
  // provide access to the baseline beginners course so student can preview immediately
  if (userEnrolledCourses.length === 0 && published.length > 0) {
    const defaultCourse = published[0];
    const curriculum = await getCurriculumWithProgress(defaultCourse.id, userId);

    userEnrolledCourses = [
      {
        courseId: defaultCourse.id,
        slug: defaultCourse.slug,
        title: defaultCourse.title,
        shortDescription: defaultCourse.short_description || defaultCourse.description || '',
        level: defaultCourse.level,
        thumbnailPath: defaultCourse.thumbnail_path || '/images/yoruba-beginners.svg',
        totalLessons: curriculum.totalLessons,
        completedLessons: curriculum.completedLessons,
        progressPercentage: curriculum.progressPercentage,
        lastAccessedLessonId: curriculum.nextLessonId,
        enrolledAt: new Date().toISOString(),
      },
    ];
  }

  return {
    enrolledCourses: userEnrolledCourses,
    catalogCourses: published,
  };
}
