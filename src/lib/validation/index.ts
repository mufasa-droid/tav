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
