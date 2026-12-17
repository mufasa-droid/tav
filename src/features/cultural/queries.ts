import { createClient } from '@/lib/supabase/server';
import { getSupabasePublicConfig } from '@/lib/supabase/config';
import {
  baselineCulturalArticles,
  baselineDailySessions,
  baselineKnowledgeEntries,
  baselineLanguages,
  baselineProverbs,
  baselineStories,
  type CulturalArticleItem,
  type DailySessionItem,
  type KnowledgeEntryItem,
  type LanguageItem,
  type ProverbIdiomItem,
  type StoryItem,
} from './baseline';

export async function getActiveLanguages(): Promise<LanguageItem[]> {
  if (!getSupabasePublicConfig().isConfigured) {
    return baselineLanguages;
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('languages')
      .select('*')
      .eq('is_active', true)
      .order('is_default', { ascending: false });

    if (error || !data || data.length === 0) {
      return baselineLanguages;
    }

    return data as unknown as LanguageItem[];
  } catch {
    return baselineLanguages;
  }
}

export async function getDailySessions(): Promise<DailySessionItem[]> {
  if (!getSupabasePublicConfig().isConfigured) {
    return baselineDailySessions;
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('daily_sessions')
      .select('*')
      .eq('status', 'published')
      .order('publish_date', { ascending: false });

    if (error || !data || data.length === 0) {
      return baselineDailySessions;
    }

    return (data as any[]).map((row) => ({
      ...row,
      exercise_options: Array.isArray(row.exercise_options) ? row.exercise_options : [],
    }));
  } catch {
    return baselineDailySessions;
  }
}

export async function getPublishedStories(level?: string): Promise<StoryItem[]> {
  const filterByLevel = (items: StoryItem[]) => {
    if (level && ['beginner', 'intermediate', 'advanced'].includes(level.toLowerCase())) {
      return items.filter((s) => s.level === level.toLowerCase());
    }
    return items;
  };

  if (!getSupabasePublicConfig().isConfigured) {
    return filterByLevel(baselineStories);
  }

  try {
    const supabase = await createClient();
    let query = supabase
      .from('stories')
      .select('*')
      .eq('status', 'published')
      .order('created_at', { ascending: false });

    if (level && ['beginner', 'intermediate', 'advanced'].includes(level.toLowerCase())) {
      query = query.eq('level', level.toLowerCase() as 'beginner' | 'intermediate' | 'advanced');
    }

    const { data, error } = await query;
    if (error || !data || data.length === 0) {
      return filterByLevel(baselineStories);
    }

    return data as unknown as StoryItem[];
  } catch {
    return filterByLevel(baselineStories);
  }
}

export async function getStoryBySlug(slug: string): Promise<StoryItem | null> {
  if (!getSupabasePublicConfig().isConfigured) {
    return baselineStories.find((s) => s.slug === slug && s.status === 'published') || null;
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('stories')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'published')
      .maybeSingle();

    if (error || !data) {
      return baselineStories.find((s) => s.slug === slug && s.status === 'published') || null;
    }

    return data as unknown as StoryItem;
  } catch {
    return baselineStories.find((s) => s.slug === slug && s.status === 'published') || null;
  }
}

export async function getPublishedProverbs(entryType?: string): Promise<ProverbIdiomItem[]> {
  const filterByType = (items: ProverbIdiomItem[]) => {
    if (entryType && ['proverb', 'idiom'].includes(entryType.toLowerCase())) {
      return items.filter((p) => p.entry_type === entryType.toLowerCase());
    }
    return items;
  };

  if (!getSupabasePublicConfig().isConfigured) {
    return filterByType(baselineProverbs);
  }

  try {
    const supabase = await createClient();
    let query = supabase
      .from('proverbs_idioms')
      .select('*')
      .eq('status', 'published')
      .order('created_at', { ascending: false });

    if (entryType && ['proverb', 'idiom'].includes(entryType.toLowerCase())) {
      query = query.eq('entry_type', entryType.toLowerCase() as 'proverb' | 'idiom');
    }

    const { data, error } = await query;
    if (error || !data || data.length === 0) {
      return filterByType(baselineProverbs);
    }

    return data as unknown as ProverbIdiomItem[];
  } catch {
    return filterByType(baselineProverbs);
  }
}

export async function getCulturalArticles(category?: string): Promise<CulturalArticleItem[]> {
  const filterByCat = (items: CulturalArticleItem[]) => {
    if (category && ['culture', 'traditions', 'names', 'heritage'].includes(category.toLowerCase())) {
      return items.filter((a) => a.category === category.toLowerCase());
    }
    return items;
  };

  if (!getSupabasePublicConfig().isConfigured) {
    return filterByCat(baselineCulturalArticles);
  }

  try {
    const supabase = await createClient();
    let query = supabase
      .from('cultural_articles')
      .select('*')
      .eq('status', 'published')
      .order('created_at', { ascending: false });

    if (category && ['culture', 'traditions', 'names', 'heritage'].includes(category.toLowerCase())) {
      query = query.eq(
        'category',
        category.toLowerCase() as 'culture' | 'traditions' | 'names' | 'heritage'
      );
    }

    const { data, error } = await query;
    if (error || !data || data.length === 0) {
      return filterByCat(baselineCulturalArticles);
    }

    return data as unknown as CulturalArticleItem[];
  } catch {
    return filterByCat(baselineCulturalArticles);
  }
}

export async function getCulturalArticleBySlug(slug: string): Promise<CulturalArticleItem | null> {
  if (!getSupabasePublicConfig().isConfigured) {
    return baselineCulturalArticles.find((a) => a.slug === slug && a.status === 'published') || null;
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('cultural_articles')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'published')
      .maybeSingle();

    if (error || !data) {
      return baselineCulturalArticles.find((a) => a.slug === slug && a.status === 'published') || null;
    }

    return data as unknown as CulturalArticleItem;
  } catch {
    return baselineCulturalArticles.find((a) => a.slug === slug && a.status === 'published') || null;
  }
}

export interface LibrarySearchResults {
  glossary: KnowledgeEntryItem[];
  proverbs: ProverbIdiomItem[];
  stories: StoryItem[];
  articles: CulturalArticleItem[];
}

export async function getPublishedKnowledgeEntries(): Promise<KnowledgeEntryItem[]> {
  if (!getSupabasePublicConfig().isConfigured) {
    return baselineKnowledgeEntries;
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('knowledge_entries')
      .select('*')
      .eq('status', 'published')
      .order('term', { ascending: true });

    if (error || !data || data.length === 0) {
      return baselineKnowledgeEntries;
    }

    return data as unknown as KnowledgeEntryItem[];
  } catch {
    return baselineKnowledgeEntries;
  }
}

/**
 * Strips Yorùbá combining diacritics for forgiving search matching
 * while preserving exact diacritics in displayed results.
 */
export function normalizeForSearch(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export async function searchKnowledgeLibrary(
  rawQuery?: string,
  categoryFilter?: string
): Promise<LibrarySearchResults> {
  const [glossary, proverbs, stories, articles] = await Promise.all([
    getPublishedKnowledgeEntries(),
    getPublishedProverbs(),
    getPublishedStories(),
    getCulturalArticles(),
  ]);

  const q = rawQuery ? normalizeForSearch(rawQuery) : '';
  const cat = categoryFilter && categoryFilter !== 'all' ? categoryFilter.toLowerCase() : null;

  const matchesQuery = (...fields: Array<string | null | undefined>) => {
    if (!q) return true;
    return fields.some((f) => f && normalizeForSearch(f).includes(q));
  };

  return {
    glossary: glossary.filter(
      (item) =>
        (!cat || item.category === cat || cat === 'glossary') &&
        matchesQuery(item.term, item.english_translation, item.cultural_note, item.example_yoruba)
    ),
    proverbs:
      !cat || cat === 'proverbs'
        ? proverbs.filter((p) =>
            matchesQuery(p.yoruba_text, p.literal_translation, p.english_meaning, p.cultural_usage)
          )
        : [],
    stories:
      !cat || cat === 'stories'
        ? stories.filter((s) =>
            matchesQuery(s.title, s.summary, s.yoruba_text, s.english_translation)
          )
        : [],
    articles:
      !cat || cat === 'culture'
        ? articles.filter((a) => matchesQuery(a.title, a.summary, a.body, a.category))
        : [],
  };
}
