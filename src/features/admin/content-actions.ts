'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient, getSupabaseAdminConfig } from '@/lib/supabase/admin';
import {
  baselineCulturalArticles,
  baselineDailySessions,
  baselineKnowledgeEntries,
  baselineProverbs,
  baselineStories,
} from '@/features/cultural/baseline';
import {
  culturalArticleInputSchema,
  dailySessionInputSchema,
  knowledgeEntryInputSchema,
  proverbInputSchema,
  storyInputSchema,
} from '@/lib/validation';

export type CulturalTableName =
  | 'daily_sessions'
  | 'stories'
  | 'proverbs_idioms'
  | 'cultural_articles'
  | 'knowledge_entries';

const UNCONFIGURED_MSG =
  'Live Supabase secret key credentials are not yet configured in .env.local. Configure your keys to persist CMS content.';

async function requireAdmin(): Promise<{ userId: string } | { error: string }> {
  if (!getSupabaseAdminConfig().isConfigured) {
    return { error: UNCONFIGURED_MSG };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Authentication required.' };
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle();

  const record = profile as { role?: string } | null;
  if (!record || record.role !== 'admin') {
    return { error: 'Forbidden: Administrator privileges are required.' };
  }

  return { userId: user.id };
}

async function resolveDefaultLanguageId(): Promise<string | null> {
  const adminClient = createAdminClient();
  const { data } = await adminClient
    .from('languages')
    .select('id')
    .eq('code', 'yo')
    .maybeSingle();
  return (data as { id?: string } | null)?.id || null;
}

function revalidateCulturalPaths() {
  revalidatePath('/admin/content');
  revalidatePath('/daily');
  revalidatePath('/stories');
  revalidatePath('/proverbs');
  revalidatePath('/explore');
  revalidatePath('/library');
  revalidatePath('/');
}

export async function getAdminCulturalContent() {
  if (!getSupabaseAdminConfig().isConfigured) {
    return {
      dailySessions: baselineDailySessions,
      stories: baselineStories,
      proverbs: baselineProverbs,
      articles: baselineCulturalArticles,
      knowledgeEntries: baselineKnowledgeEntries,
    };
  }

  try {
    const adminClient = createAdminClient();
    const [dailyRes, storiesRes, proverbsRes, articlesRes, knowledgeRes] = await Promise.all([
      adminClient.from('daily_sessions').select('*').order('publish_date', { ascending: false }),
      adminClient.from('stories').select('*').order('created_at', { ascending: false }),
      adminClient.from('proverbs_idioms').select('*').order('created_at', { ascending: false }),
      adminClient.from('cultural_articles').select('*').order('created_at', { ascending: false }),
      adminClient.from('knowledge_entries').select('*').order('created_at', { ascending: false }),
    ]);

    return {
      dailySessions:
        dailyRes.data && dailyRes.data.length > 0
          ? (dailyRes.data as any[])
          : baselineDailySessions,
      stories:
        storiesRes.data && storiesRes.data.length > 0
          ? (storiesRes.data as any[])
          : baselineStories,
      proverbs:
        proverbsRes.data && proverbsRes.data.length > 0
          ? (proverbsRes.data as any[])
          : baselineProverbs,
      articles:
        articlesRes.data && articlesRes.data.length > 0
          ? (articlesRes.data as any[])
          : baselineCulturalArticles,
      knowledgeEntries:
        knowledgeRes.data && knowledgeRes.data.length > 0
          ? (knowledgeRes.data as any[])
          : baselineKnowledgeEntries,
    };
  } catch {
    return {
      dailySessions: baselineDailySessions,
      stories: baselineStories,
      proverbs: baselineProverbs,
      articles: baselineCulturalArticles,
      knowledgeEntries: baselineKnowledgeEntries,
    };
  }
}

export async function createDailySession(formData: FormData) {
  const auth = await requireAdmin();
  if ('error' in auth) return { error: auth.error };

  const rawOptions = String(formData.get('exercise_options') || '')
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);

  const parsed = dailySessionInputSchema.safeParse({
    title: formData.get('title'),
    word_or_phrase: formData.get('word_or_phrase'),
    phonetic_guide: formData.get('phonetic_guide') || undefined,
    tone_pattern: formData.get('tone_pattern') || undefined,
    english_meaning: formData.get('english_meaning'),
    usage_example_yoruba: formData.get('usage_example_yoruba'),
    usage_example_english: formData.get('usage_example_english'),
    cultural_note: formData.get('cultural_note') || undefined,
    exercise_question: formData.get('exercise_question'),
    exercise_options: rawOptions,
    exercise_correct_index: Number(formData.get('exercise_correct_index') || 0),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || 'Invalid daily session data.' };
  }

  const languageId = await resolveDefaultLanguageId();
  if (!languageId) {
    return { error: 'Default Yorùbá language record not found. Run migration 00002 first.' };
  }

  const adminClient = createAdminClient();
  const { error } = await (adminClient.from('daily_sessions') as any).insert({
    ...parsed.data,
    language_id: languageId,
    status: 'published',
  });

  if (error) return { error: error.message };
  revalidateCulturalPaths();
  return { success: true };
}

export async function createStory(formData: FormData) {
  const auth = await requireAdmin();
  if ('error' in auth) return { error: auth.error };

  const parsed = storyInputSchema.safeParse({
    title: formData.get('title'),
    slug: formData.get('slug'),
    level: formData.get('level') || 'beginner',
    summary: formData.get('summary') || undefined,
    yoruba_text: formData.get('yoruba_text'),
    english_translation: formData.get('english_translation'),
    cultural_explanation: formData.get('cultural_explanation') || undefined,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || 'Invalid story details.' };
  }

  const languageId = await resolveDefaultLanguageId();
  if (!languageId) {
    return { error: 'Default Yorùbá language record not found. Run migration 00002 first.' };
  }

  const adminClient = createAdminClient();
  const { error } = await (adminClient.from('stories') as any).insert({
    ...parsed.data,
    language_id: languageId,
    status: 'published',
  });

  if (error) return { error: error.message };
  revalidateCulturalPaths();
  return { success: true };
}

export async function createProverb(formData: FormData) {
  const auth = await requireAdmin();
  if ('error' in auth) return { error: auth.error };

  const parsed = proverbInputSchema.safeParse({
    entry_type: formData.get('entry_type') || 'proverb',
    yoruba_text: formData.get('yoruba_text'),
    literal_translation: formData.get('literal_translation'),
    english_meaning: formData.get('english_meaning'),
    cultural_usage: formData.get('cultural_usage') || undefined,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || 'Invalid proverb/idiom details.' };
  }

  const languageId = await resolveDefaultLanguageId();
  if (!languageId) {
    return { error: 'Default Yorùbá language record not found. Run migration 00002 first.' };
  }

  const adminClient = createAdminClient();
  const { error } = await (adminClient.from('proverbs_idioms') as any).insert({
    ...parsed.data,
    language_id: languageId,
    status: 'published',
  });

  if (error) return { error: error.message };
  revalidateCulturalPaths();
  return { success: true };
}

export async function createCulturalArticle(formData: FormData) {
  const auth = await requireAdmin();
  if ('error' in auth) return { error: auth.error };

  const parsed = culturalArticleInputSchema.safeParse({
    category: formData.get('category') || 'culture',
    title: formData.get('title'),
    slug: formData.get('slug'),
    summary: formData.get('summary'),
    body: formData.get('body'),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || 'Invalid article details.' };
  }

  const languageId = await resolveDefaultLanguageId();
  if (!languageId) {
    return { error: 'Default Yorùbá language record not found. Run migration 00002 first.' };
  }

  const adminClient = createAdminClient();
  const { error } = await (adminClient.from('cultural_articles') as any).insert({
    ...parsed.data,
    language_id: languageId,
    status: 'published',
  });

  if (error) return { error: error.message };
  revalidateCulturalPaths();
  return { success: true };
}

export async function createKnowledgeEntry(formData: FormData) {
  const auth = await requireAdmin();
  if ('error' in auth) return { error: auth.error };

  const parsed = knowledgeEntryInputSchema.safeParse({
    term: formData.get('term'),
    english_translation: formData.get('english_translation'),
    category: formData.get('category') || 'vocabulary',
    part_of_speech: formData.get('part_of_speech') || undefined,
    tone_breakdown: formData.get('tone_breakdown') || undefined,
    example_yoruba: formData.get('example_yoruba') || undefined,
    example_english: formData.get('example_english') || undefined,
    cultural_note: formData.get('cultural_note') || undefined,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || 'Invalid knowledge entry details.' };
  }

  const languageId = await resolveDefaultLanguageId();
  if (!languageId) {
    return { error: 'Default Yorùbá language record not found. Run migration 00002 first.' };
  }

  const adminClient = createAdminClient();
  const { error } = await (adminClient.from('knowledge_entries') as any).insert({
    ...parsed.data,
    language_id: languageId,
    status: 'published',
  });

  if (error) return { error: error.message };
  revalidateCulturalPaths();
  return { success: true };
}

export async function toggleContentStatus(
  table: CulturalTableName,
  id: string,
  status: 'draft' | 'published' | 'archived'
) {
  const auth = await requireAdmin();
  if ('error' in auth) return { error: auth.error };

  const adminClient = createAdminClient();
  const { error } = await (adminClient.from(table) as any)
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', id);

  if (error) return { error: error.message };
  revalidateCulturalPaths();
  return { success: true };
}

export async function deleteContentItem(table: CulturalTableName, id: string) {
  const auth = await requireAdmin();
  if ('error' in auth) return { error: auth.error };

  const adminClient = createAdminClient();
  const { error } = await adminClient.from(table).delete().eq('id', id);

  if (error) return { error: error.message };
  revalidateCulturalPaths();
  return { success: true };
}
