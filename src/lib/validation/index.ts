import { z } from 'zod';

export const signInSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const signUpSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

export const resetPasswordSchema = z
  .object({
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(8, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const checkoutSchema = z.object({
  courseId: z.string().uuid('Invalid course ID'),
  returnUrl: z.string().url().optional(),
});

export const progressUpdateSchema = z.object({
  lessonId: z.string().uuid('Invalid lesson ID'),
  status: z.enum(['not_started', 'in_progress', 'completed']),
  lastPositionSeconds: z.number().int().nonnegative().optional(),
});

export const courseInputSchema = z.object({
  title: z.string().min(3, 'Course title must be at least 3 characters'),
  slug: z
    .string()
    .min(3, 'Slug must be at least 3 characters')
    .regex(/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens'),
  short_description: z.string().max(300, 'Short description must be under 300 characters').optional(),
  description: z.string().optional(),
  level: z.enum(['beginner', 'intermediate', 'advanced']),
  price_amount: z.number().int().nonnegative('Price must be zero or positive'),
  currency: z.string().min(3).max(3).default('NGN'),
});

export const moduleInputSchema = z.object({
  course_id: z.string().min(1, 'Course ID is required'),
  title: z.string().min(2, 'Module title must be at least 2 characters'),
  description: z.string().optional(),
  sort_order: z.number().int().nonnegative().default(1),
});

export const lessonInputSchema = z.object({
  module_id: z.string().min(1, 'Module ID is required'),
  title: z.string().min(2, 'Lesson title must be at least 2 characters'),
  lesson_type: z.enum(['video', 'audio', 'text']).default('video'),
  body: z.string().optional(),
  video_asset_id: z.string().optional(),
  duration_seconds: z.number().int().nonnegative().optional(),
  is_preview: z.boolean().default(false),
  sort_order: z.number().int().nonnegative().default(1),
});

export const manualEnrolmentSchema = z.object({
  user_id: z.string().uuid('Valid student user ID (UUID) is required'),
  course_id: z.string().min(1, 'Course ID is required'),
});

export const dailySessionInputSchema = z.object({
  title: z.string().min(2, 'Session title is required'),
  word_or_phrase: z.string().min(1, 'Yorùbá word or phrase is required'),
  phonetic_guide: z.string().optional(),
  tone_pattern: z.string().optional(),
  english_meaning: z.string().min(1, 'English meaning is required'),
  usage_example_yoruba: z.string().min(2, 'Yorùbá example is required'),
  usage_example_english: z.string().min(2, 'English example is required'),
  cultural_note: z.string().optional(),
  exercise_question: z.string().min(3, 'Exercise question is required'),
  exercise_options: z.array(z.string().min(1)).min(2, 'Provide at least 2 exercise options'),
  exercise_correct_index: z.number().int().nonnegative(),
});

export const storyInputSchema = z.object({
  title: z.string().min(3, 'Story title is required'),
  slug: z
    .string()
    .min(3)
    .regex(/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens'),
  level: z.enum(['beginner', 'intermediate', 'advanced']),
  summary: z.string().optional(),
  yoruba_text: z.string().min(10, 'Yorùbá story text is required'),
  english_translation: z.string().min(10, 'English translation is required'),
  cultural_explanation: z.string().optional(),
});

export const proverbInputSchema = z.object({
  entry_type: z.enum(['proverb', 'idiom']),
  yoruba_text: z.string().min(3, 'Yorùbá proverb or idiom is required'),
  literal_translation: z.string().min(3, 'Literal translation is required'),
  english_meaning: z.string().min(3, 'English meaning is required'),
  cultural_usage: z.string().optional(),
});

export const culturalArticleInputSchema = z.object({
  category: z.enum(['culture', 'traditions', 'names', 'heritage']),
  title: z.string().min(3, 'Article title is required'),
  slug: z
    .string()
    .min(3)
    .regex(/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens'),
  summary: z.string().min(5, 'Summary is required'),
  body: z.string().min(20, 'Article body is required'),
});

export const knowledgeEntryInputSchema = z.object({
  term: z.string().min(1, 'Yorùbá term is required'),
  english_translation: z.string().min(1, 'English translation is required'),
  category: z.enum(['vocabulary', 'expression', 'grammar', 'naming', 'etiquette']),
  part_of_speech: z.string().optional(),
  tone_breakdown: z.string().optional(),
  example_yoruba: z.string().optional(),
  example_english: z.string().optional(),
  cultural_note: z.string().optional(),
});

export const translateSchema = z
  .object({
    text: z
      .string()
      .trim()
      .min(1, 'Please enter text to translate')
      .max(1000, 'Please keep translations under 1,000 characters'),
    sourceLang: z.enum(['en', 'yo']),
    targetLang: z.enum(['en', 'yo']),
  })
  .refine((d) => d.sourceLang !== d.targetLang, {
    message: 'Source and target languages must differ',
  });

export type SignInInput = z.infer<typeof signInSchema>;
export type SignUpInput = z.infer<typeof signUpSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type ProgressUpdateInput = z.infer<typeof progressUpdateSchema>;
export type CourseInput = z.infer<typeof courseInputSchema>;
export type ModuleInput = z.infer<typeof moduleInputSchema>;
export type LessonInput = z.infer<typeof lessonInputSchema>;
export type ManualEnrolmentInput = z.infer<typeof manualEnrolmentSchema>;
