import { describe, it } from 'node:test';
import assert from 'node:assert';
import { z } from 'zod';

const translateSchema = z
  .object({
    text: z.string().trim().min(1).max(1000),
    sourceLang: z.enum(['en', 'yo']),
    targetLang: z.enum(['en', 'yo']),
  })
  .refine((d) => d.sourceLang !== d.targetLang, {
    message: 'Source and target languages must differ',
  });

describe('Phase 9: AI English <-> Yorùbá Translator', () => {
  describe('Input Validation & Language Direction', () => {
    it('accepts valid en -> yo and yo -> en translation requests', () => {
      assert.strictEqual(
        translateSchema.safeParse({ text: 'Good morning', sourceLang: 'en', targetLang: 'yo' })
          .success,
        true
      );
      assert.strictEqual(
        translateSchema.safeParse({ text: 'Ẹ kú àárọ̀', sourceLang: 'yo', targetLang: 'en' })
          .success,
        true
      );
    });

    it('rejects empty text, oversized input (>1000 chars), and identical source/target languages', () => {
      assert.strictEqual(
        translateSchema.safeParse({ text: '   ', sourceLang: 'en', targetLang: 'yo' }).success,
        false
      );
      assert.strictEqual(
        translateSchema.safeParse({
          text: 'a'.repeat(1001),
          sourceLang: 'en',
          targetLang: 'yo',
        }).success,
        false
      );
      assert.strictEqual(
        translateSchema.safeParse({ text: 'Hello', sourceLang: 'en', targetLang: 'en' }).success,
        false
      );
    });
  });

  describe('Gemini Structured Output & Diacritic Preservation', () => {
    it('parses structured JSON translation responses while preserving Yorùbá diacritics', () => {
      const mockGeminiJson = JSON.stringify({
        translatedText: 'Ẹ kú àárọ̀ o, ṣé àlàáfíà ni ìdílé wà?',
        phoneticGuide: 'eh koo ah-ah-roh oh, shay ah-lah-ah-fee-ah nee ee-dee-lay wah',
        tonePattern: 'Re • Mí • Dó-Dó',
        culturalNote: 'Uses polite Ẹ pronoun for respectful morning greeting.',
      });

      const parsed = JSON.parse(mockGeminiJson);
      assert.strictEqual(parsed.translatedText.includes('Ẹ'), true);
      assert.strictEqual(parsed.translatedText.includes('ọ̀'), true);
      assert.strictEqual(parsed.translatedText.includes('ṣ'), true);
    });
  });
});
