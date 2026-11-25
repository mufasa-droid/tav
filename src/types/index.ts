export * from './database';

export interface CourseWithDetails {
  id: string;
  title: string;
  slug: string;
  short_description: string | null;
  description: string | null;
  level: 'beginner' | 'intermediate' | 'advanced';
  thumbnail_path: string | null;
  price_amount: number;
  currency: string;
  status: 'draft' | 'published' | 'archived';
  modules?: ModuleWithLessons[];
  isEnrolled?: boolean;
}

export interface ModuleWithLessons {
  id: string;
  course_id: string;
  title: string;
  description: string | null;
  sort_order: number;
  lessons: LessonSummary[];
}

export interface LessonSummary {
  id: string;
  module_id: string;
  title: string;
  lesson_type: 'video' | 'audio' | 'text';
  duration_seconds: number | null;
  is_preview: boolean;
  sort_order: number;
  completed?: boolean;
}

export interface EnrolledCourseCard {
  enrolmentId: string;
  courseId: string;
  title: string;
  slug: string;
  thumbnail_path: string | null;
  level: string;
  progressPercent: number;
  totalLessons: number;
  completedLessons: number;
  nextLessonId?: string;
  nextLessonTitle?: string;
}
