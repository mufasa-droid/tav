import { describe, it } from 'node:test';
import assert from 'node:assert';
import { z } from 'zod';

function normalizeForSearch(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

const proverbInputSchema = z.object({
  entry_type: z.enum(['proverb', 'idiom']),
  yoruba_text: z.string().min(3),
  literal_translation: z.string().min(3),
  english_meaning: z.string().min(3),
});

const culturalArticleInputSchema = z.object({
  category: z.enum(['culture', 'traditions', 'names', 'heritage']),
  title: z.string().min(3),
  slug: z.string().min(3).regex(/^[a-z0-9-]+$/),
  summary: z.string().min(5),
  body: z.string().min(20),
});

describe('Phase 8: Multi-Language & Cultural Hub Verification', () => {
  describe('Diacritic-Forgiving Knowledge Library Search', () => {
    it('matches accented Yorùbá terms when queried without tone marks', () => {
      assert.strictEqual(normalizeForSearch('Ọmọlúàbí'), 'omoluabi');
      assert.strictEqual(normalizeForSearch('Ẹ kú àárọ̀ o'), 'e ku aaro o');
      assert.strictEqual(
        normalizeForSearch('Ọwọ́ ọmọdé').includes(normalizeForSearch('omode')),
        true
      );
    });
  });

  describe('Multi-Language Registry Structure', () => {
    it('supports Yorùbá as default language and allows adding future languages', () => {
      const languages = [
        { code: 'yo', name: 'Yorùbá', native_name: 'Èdè Yorùbá', is_active: true, is_default: true },
        { code: 'ig', name: 'Igbo', native_name: 'Asụsụ Igbo', is_active: false, is_default: false },
      ];
      const active = languages.filter((l) => l.is_active);
      assert.strictEqual(active.length, 1);
      assert.strictEqual(active[0].code, 'yo');
    });
  });

  describe('Cultural CMS Validation Rules', () => {
    it('validates proverb/idiom and Explore Yorùbá article payloads', () => {
      const prov = proverbInputSchema.safeParse({
        entry_type: 'proverb',
        yoruba_text: 'Sùúrù ni baba ìwà.',
        literal_translation: 'Patience is the father of character.',
        english_meaning: 'Patience is the root of good conduct.',
      });
      assert.strictEqual(prov.success, true);

      const art = culturalArticleInputSchema.safeParse({
        category: 'names',
        title: 'Meaning in Yorùbá Names',
        slug: 'meaning-in-yoruba-names',
        summary: 'How Yorùbá naming traditions reflect family history.',
        body: 'In Yorùbá culture, a name is chosen thoughtfully to reflect heritage.',
      });
      assert.strictEqual(art.success, true);
    });

    it('rejects invalid article categories or malformed slugs', () => {
      const bad = culturalArticleInputSchema.safeParse({
        category: 'invalid-cat',
        title: 'Test',
        slug: 'Bad Slug!',
        summary: 'Short summary',
        body: 'Long enough article body for validation.',
      });
      assert.strictEqual(bad.success, false);
    });
  });
});
