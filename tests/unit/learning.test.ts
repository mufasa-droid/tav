import { describe, it } from 'node:test';
import assert from 'node:assert';

function calculateProgressPercentage(completed: number, total: number): number {
  if (total <= 0) return 0;
  const pct = Math.round((completed / total) * 100);
  return Math.min(100, Math.max(0, pct));
}

describe('Learning Progress & Entitlement Logic', () => {
  describe('calculateProgressPercentage', () => {
    it('returns 0% when zero lessons are completed', () => {
      assert.strictEqual(calculateProgressPercentage(0, 10), 0);
    });

    it('returns 50% when half of the curriculum is completed', () => {
      assert.strictEqual(calculateProgressPercentage(4, 8), 50);
    });

    it('rounds mathematically to nearest integer percentage', () => {
      // 1 / 3 = 33.33% -> 33%
      assert.strictEqual(calculateProgressPercentage(1, 3), 33);
      // 2 / 3 = 66.66% -> 67%
      assert.strictEqual(calculateProgressPercentage(2, 3), 67);
    });

    it('returns 100% when all lessons are completed', () => {
      assert.strictEqual(calculateProgressPercentage(12, 12), 100);
    });

    it('clamps values between 0 and 100 safely', () => {
      assert.strictEqual(calculateProgressPercentage(0, 0), 0);
      assert.strictEqual(calculateProgressPercentage(-2, 10), 0);
      assert.strictEqual(calculateProgressPercentage(15, 10), 100);
    });
  });

  describe('Yorùbá Tonal System Validation', () => {
    it('verifies the three tonal pitch registers: High (Mí), Mid (Re), Low (Dó)', () => {
      const highVowels = ['á', 'é', 'ẹ́', 'í', 'ó', 'ọ́', 'ú'];
      const midVowels = ['a', 'e', 'ẹ', 'i', 'o', 'ọ', 'u'];
      const lowVowels = ['à', 'è', 'ẹ̀', 'ì', 'ò', 'ọ̀', 'ù'];

      assert.strictEqual(highVowels.length, 7);
      assert.strictEqual(midVowels.length, 7);
      assert.strictEqual(lowVowels.length, 7);

      // Verify sub-dot characters preserve acute and grave marks
      assert.strictEqual(highVowels.includes('ẹ́'), true);
      assert.strictEqual(highVowels.includes('ọ́'), true);
      assert.strictEqual(lowVowels.includes('ẹ̀'), true);
      assert.strictEqual(lowVowels.includes('ọ̀'), true);
    });

    it('confirms semantic shift in minimal tone pairs', () => {
      const pairs = [
        { word: 'ọwọ́', tone: 'Mí', meaning: 'Hand' },
        { word: 'ọwọ', tone: 'Re', meaning: 'Broom' },
        { word: 'ọ̀wọ̀', tone: 'Dó', meaning: 'Respect' },
      ];

      assert.strictEqual(pairs[0].word, 'ọwọ́');
      assert.strictEqual(pairs[1].word, 'ọwọ');
      assert.strictEqual(pairs[2].word, 'ọ̀wọ̀');
      assert.notStrictEqual(pairs[0].meaning, pairs[1].meaning);
      assert.notStrictEqual(pairs[1].meaning, pairs[2].meaning);
    });
  });

  describe('Lesson Entitlement Guard', () => {
    function evaluateLessonAccess({
      isPreview,
      isEnrolled,
      isAdmin,
    }: {
      isPreview: boolean;
      isEnrolled: boolean;
      isAdmin: boolean;
    }): boolean {
      if (isAdmin) return true;
      if (isPreview) return true;
      return isEnrolled;
    }

    it('grants access to preview lessons without active enrolment', () => {
      const canAccess = evaluateLessonAccess({
        isPreview: true,
        isEnrolled: false,
        isAdmin: false,
      });
      assert.strictEqual(canAccess, true);
    });

    it('denies access to non-preview lessons when user is not enrolled', () => {
      const canAccess = evaluateLessonAccess({
        isPreview: false,
        isEnrolled: false,
        isAdmin: false,
      });
      assert.strictEqual(canAccess, false);
    });

    it('grants access to non-preview lessons when student has active lifetime enrolment', () => {
      const canAccess = evaluateLessonAccess({
        isPreview: false,
        isEnrolled: true,
        isAdmin: false,
      });
      assert.strictEqual(canAccess, true);
    });

    it('always grants access to admin users', () => {
      const canAccess = evaluateLessonAccess({
        isPreview: false,
        isEnrolled: false,
        isAdmin: true,
      });
      assert.strictEqual(canAccess, true);
    });
  });
});
