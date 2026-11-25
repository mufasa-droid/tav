import { describe, it } from 'node:test';
import assert from 'node:assert';
import { z } from 'zod';

const courseInputSchema = z.object({
  title: z.string().min(3, 'Course title must be at least 3 characters'),
  slug: z
    .string()
    .min(3, 'Slug must be at least 3 characters')
    .regex(/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens'),
  short_description: z.string().max(300).optional(),
  description: z.string().optional(),
  level: z.enum(['beginner', 'intermediate', 'advanced']),
  price_amount: z.number().int().nonnegative(),
  currency: z.string().min(3).max(3).default('NGN'),
});

const moduleInputSchema = z.object({
  course_id: z.string().min(1),
  title: z.string().min(2),
  description: z.string().optional(),
  sort_order: z.number().int().nonnegative().default(1),
});

const lessonInputSchema = z.object({
  module_id: z.string().min(1),
  title: z.string().min(2),
  lesson_type: z.enum(['video', 'audio', 'text']).default('video'),
  duration_seconds: z.number().int().nonnegative().optional(),
  is_preview: z.boolean().default(false),
  sort_order: z.number().int().nonnegative().default(1),
});

describe('Admin CMS Validation & Authorization Rules', () => {
  describe('courseInputSchema', () => {
    it('accepts valid Yorùbá course creation payloads', () => {
      const res = courseInputSchema.safeParse({
        title: 'Yorùbá Proverbs & Idiomatic Fluency',
        slug: 'yoruba-proverbs-fluency',
        level: 'advanced',
        price_amount: 5500000,
        currency: 'NGN',
      });
      assert.strictEqual(res.success, true);
    });

    it('rejects invalid slugs with uppercase letters or spaces', () => {
      const res = courseInputSchema.safeParse({
        title: 'Yorùbá Proverbs',
        slug: 'Yoruba Proverbs!',
        level: 'beginner',
        price_amount: 2500000,
      });
      assert.strictEqual(res.success, false);
    });

    it('rejects negative course prices', () => {
      const res = courseInputSchema.safeParse({
        title: 'Yorùbá Proverbs',
        slug: 'yoruba-proverbs',
        level: 'beginner',
        price_amount: -500,
      });
      assert.strictEqual(res.success, false);
    });
  });

  describe('moduleInputSchema & lessonInputSchema', () => {
    it('validates module and lesson payloads cleanly', () => {
      const mod = moduleInputSchema.safeParse({
        course_id: '11111111-1111-1111-1111-111111111111',
        title: 'Module 3: Numbers & Counting',
        sort_order: 3,
      });
      assert.strictEqual(mod.success, true);

      const les = lessonInputSchema.safeParse({
        module_id: 'mod-3',
        title: 'Counting 1 to 20',
        lesson_type: 'video',
        duration_seconds: 480,
        is_preview: false,
        sort_order: 1,
      });
      assert.strictEqual(les.success, true);
    });
  });

  describe('Admin Role Enforcement', () => {
    function canPerformAdminMutation(role?: string | null): boolean {
      return role === 'admin';
    }

    it('allows only admin role to perform CMS mutations', () => {
      assert.strictEqual(canPerformAdminMutation('admin'), true);
      assert.strictEqual(canPerformAdminMutation('student'), false);
      assert.strictEqual(canPerformAdminMutation('instructor'), false);
      assert.strictEqual(canPerformAdminMutation(null), false);
    });
  });
});
