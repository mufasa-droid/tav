'use server';

import { createClient } from '@/lib/supabase/server';
import { createAdminClient, getSupabaseAdminConfig } from '@/lib/supabase/admin';
import { isGeminiConfigured, translateWithGemini } from '@/lib/ai/gemini';
import {
  getPublishedKnowledgeEntries,
  getPublishedProverbs,
  normalizeForSearch,
} from '@/features/cultural/queries';
import { translateSchema } from '@/lib/validation';

export interface TranslationResult {
  translatedText: string;
  source: 'verified_library' | 'gemini' | 'fallback';
  phoneticGuide?: string;
  tonePattern?: string;
  literalMeaning?: string;
  culturalNote?: string;
  relatedTerms?: Array<{
    id: string;
    term: string;
    english_translation: string;
    tone_breakdown: string | null;
  }>;
  notice?: string;
  error?: string;
}

async function logTranslation({
  sourceLang,
  targetLang,
  sourceText,
  translatedText,
  provider,
}: {
  sourceLang: 'en' | 'yo';
  targetLang: 'en' | 'yo';
  sourceText: string;
  translatedText: string;
  provider: 'verified_library' | 'gemini' | 'fallback';
}) {
  if (!getSupabaseAdminConfig().isConfigured) return;

  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const adminClient = createAdminClient();
    await (adminClient.from('translation_logs') as any).insert({
      source_lang: sourceLang,
      target_lang: targetLang,
      source_text: sourceText,
      translated_text: translatedText,
      provider,
      user_id: user?.id || null,
    });
  } catch {
    // Logging must never block translation responses
  }
}

/**
 * Hybrid English <-> Yorùbá translation:
 * 1. Checks verified TAV Knowledge Library & Proverbs first for exact human-curated matches.
 * 2. Uses Google Gemini API (`gemini-2.5-flash`) for open-ended translations with tone marks.
 * 3. Falls back cleanly with related Knowledge Library suggestions if GEMINI_API_KEY is not yet set.
 */
export async function translateText(input: {
  text: string;
  sourceLang: 'en' | 'yo';
  targetLang: 'en' | 'yo';
}): Promise<TranslationResult> {
  const validated = translateSchema.safeParse(input);
  if (!validated.success) {
    return {
      translatedText: '',
      source: 'fallback',
      error: validated.error.issues[0]?.message || 'Invalid translation request.',
    };
  }

  const { text, sourceLang, targetLang } = validated.data;
  const normalizedQuery = normalizeForSearch(text);

  const [glossary, proverbs] = await Promise.all([
    getPublishedKnowledgeEntries(),
    getPublishedProverbs(),
  ]);

  // Collect related verified terms for cross-referencing
  const relatedTerms = glossary
    .filter((entry) => {
      const y = normalizeForSearch(entry.term);
      const e = normalizeForSearch(entry.english_translation);
      return (
        y.includes(normalizedQuery) ||
        e.includes(normalizedQuery) ||
        normalizedQuery.includes(y) ||
        normalizedQuery.includes(e)
      );
    })
    .slice(0, 4)
    .map((entry) => ({
      id: entry.id,
      term: entry.term,
      english_translation: entry.english_translation,
      tone_breakdown: entry.tone_breakdown,
    }));

  // 1. Tier 1: Exact match in Verified Knowledge Library
  const exactGlossary = glossary.find((entry) => {
    const field =
      sourceLang === 'en'
        ? normalizeForSearch(entry.english_translation)
        : normalizeForSearch(entry.term);
    return field === normalizedQuery;
  });

  if (exactGlossary) {
    const translatedText =
      sourceLang === 'en' ? exactGlossary.term : exactGlossary.english_translation;

    await logTranslation({
      sourceLang,
      targetLang,
      sourceText: text,
      translatedText,
      provider: 'verified_library',
    });

    return {
      translatedText,
      source: 'verified_library',
      tonePattern: exactGlossary.tone_breakdown || undefined,
      culturalNote: exactGlossary.cultural_note || undefined,
      relatedTerms,
    };
  }

  // Check exact match in Proverbs & Idioms
  const exactProverb = proverbs.find((p) => {
    const field =
      sourceLang === 'en'
        ? normalizeForSearch(p.english_meaning)
        : normalizeForSearch(p.yoruba_text);
    return field === normalizedQuery;
  });

  if (exactProverb) {
    const translatedText =
      sourceLang === 'en' ? exactProverb.yoruba_text : exactProverb.english_meaning;

    await logTranslation({
      sourceLang,
      targetLang,
      sourceText: text,
      translatedText,
      provider: 'verified_library',
    });

    return {
      translatedText,
      source: 'verified_library',
      literalMeaning: exactProverb.literal_translation,
      culturalNote: exactProverb.cultural_usage || undefined,
      relatedTerms,
    };
  }

  // 2. Tier 2: Gemini AI Translation
  if (isGeminiConfigured()) {
    try {
      const aiResult = await translateWithGemini({ text, sourceLang, targetLang });

      await logTranslation({
        sourceLang,
        targetLang,
        sourceText: text,
        translatedText: aiResult.translatedText,
        provider: 'gemini',
      });

      return {
        ...aiResult,
        source: 'gemini',
        relatedTerms,
      };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'AI translation request failed.';
      return {
        translatedText: '',
        source: 'fallback',
        relatedTerms,
        error: message,
      };
    }
  }

  // 3. Graceful Fallback when GEMINI_API_KEY is not yet configured
  return {
    translatedText:
      relatedTerms.length > 0
        ? sourceLang === 'en'
          ? relatedTerms[0].term
          : relatedTerms[0].english_translation
        : '',
    source: 'fallback',
    relatedTerms,
    notice:
      'Open-ended AI translation is ready for your GEMINI_API_KEY in .env.local / Vercel. Verified matches from the TAV Knowledge Library are shown below.',
  };
}
