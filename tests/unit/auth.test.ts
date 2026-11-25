import { describe, it } from 'node:test';
import assert from 'node:assert';
import { z } from 'zod';

// Mirror validation schemas for unit verification under native node:test runner
const signInSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const signUpSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

const resetPasswordSchema = z
  .object({
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(8, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

describe('Auth Validation Schemas', () => {
  describe('signInSchema', () => {
    it('accepts valid email and password of 6+ characters', () => {
      const res = signInSchema.safeParse({
        email: 'student@example.com',
        password: 'password123',
      });
      assert.strictEqual(res.success, true);
    });

    it('rejects invalid email addresses', () => {
      const res = signInSchema.safeParse({
        email: 'invalid-email',
        password: 'password123',
      });
      assert.strictEqual(res.success, false);
      if (!res.success) {
        assert.strictEqual(res.error.issues[0]?.message, 'Please enter a valid email address');
      }
    });

    it('rejects passwords under 6 characters', () => {
      const res = signInSchema.safeParse({
        email: 'student@example.com',
        password: '12345',
      });
      assert.strictEqual(res.success, false);
      if (!res.success) {
        assert.strictEqual(res.error.issues[0]?.message, 'Password must be at least 6 characters');
      }
    });
  });

  describe('signUpSchema', () => {
    it('accepts full name, email, and password of 6+ characters', () => {
      const res = signUpSchema.safeParse({
        fullName: 'Adébáyọ̀ Ọlátúnjí',
        email: 'adebayo@example.com',
        password: 'securePassword123',
      });
      assert.strictEqual(res.success, true);
    });

    it('rejects names under 2 characters', () => {
      const res = signUpSchema.safeParse({
        fullName: 'A',
        email: 'adebayo@example.com',
        password: 'securePassword123',
      });
      assert.strictEqual(res.success, false);
    });
  });

  describe('forgotPasswordSchema', () => {
    it('accepts valid email address', () => {
      const res = forgotPasswordSchema.safeParse({
        email: 'learner@tavlanguagehub.com',
      });
      assert.strictEqual(res.success, true);
    });

    it('rejects malformed email', () => {
      const res = forgotPasswordSchema.safeParse({
        email: 'not-an-email',
      });
      assert.strictEqual(res.success, false);
    });
  });

  describe('resetPasswordSchema', () => {
    it('accepts matching passwords of 8+ characters', () => {
      const res = resetPasswordSchema.safeParse({
        password: 'newSecurePassword2026',
        confirmPassword: 'newSecurePassword2026',
      });
      assert.strictEqual(res.success, true);
    });

    it('rejects passwords under 8 characters', () => {
      const res = resetPasswordSchema.safeParse({
        password: 'short77',
        confirmPassword: 'short77',
      });
      assert.strictEqual(res.success, false);
    });

    it('rejects mismatched confirmation passwords', () => {
      const res = resetPasswordSchema.safeParse({
        password: 'newSecurePassword2026',
        confirmPassword: 'differentPassword2026',
      });
      assert.strictEqual(res.success, false);
      if (!res.success) {
        assert.strictEqual(res.error.issues[0]?.message, 'Passwords do not match');
      }
    });
  });
});

describe('Auth Route Security & Open Redirect Prevention', () => {
  it('correctly filters safe relative redirect paths and rejects malicious protocol URLs', () => {
    function sanitizeNext(next: string | null): string {
      if (!next) return '/dashboard';
      if (next.startsWith('/') && !next.startsWith('//')) {
        return next;
      }
      return '/dashboard';
    }

    assert.strictEqual(sanitizeNext('/courses/yoruba-beginners-foundations'), '/courses/yoruba-beginners-foundations');
    assert.strictEqual(sanitizeNext('/learn/11111111-1111-1111-1111-111111111111'), '/learn/11111111-1111-1111-1111-111111111111');
    assert.strictEqual(sanitizeNext('/dashboard'), '/dashboard');

    // Open redirect attack vectors must fallback to /dashboard
    assert.strictEqual(sanitizeNext('https://evil-phishing-site.com'), '/dashboard');
    assert.strictEqual(sanitizeNext('//evil-phishing-site.com'), '/dashboard');
    assert.strictEqual(sanitizeNext('javascript:alert(1)'), '/dashboard');
    assert.strictEqual(sanitizeNext(null), '/dashboard');
  });

  it('correctly identifies protected student and admin route patterns', () => {
    const isStudentProtected = (path: string) => path.startsWith('/dashboard') || path.startsWith('/learn');
    const isAdminProtected = (path: string) => path.startsWith('/admin');
    const isAuthRoute = (path: string) =>
      path.startsWith('/sign-in') || path.startsWith('/sign-up') || path.startsWith('/forgot-password');

    assert.strictEqual(isStudentProtected('/dashboard'), true);
    assert.strictEqual(isStudentProtected('/learn/intro-lesson'), true);
    assert.strictEqual(isStudentProtected('/courses'), false);
    assert.strictEqual(isStudentProtected('/about'), false);

    assert.strictEqual(isAdminProtected('/admin'), true);
    assert.strictEqual(isAdminProtected('/admin/courses'), true);
    assert.strictEqual(isAdminProtected('/dashboard'), false);

    assert.strictEqual(isAuthRoute('/sign-in'), true);
    assert.strictEqual(isAuthRoute('/sign-up'), true);
    assert.strictEqual(isAuthRoute('/forgot-password'), true);
    assert.strictEqual(isAuthRoute('/reset-password'), false); // Allowed during recovery flow
  });
});
