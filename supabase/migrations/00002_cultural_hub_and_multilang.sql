-- TAV Language Hub - Phase 8 Migration: Multi-Language Architecture & Cultural Hub
-- Adds `languages` table, multi-language scoping on courses, and content tables for:
-- Daily Quick Learning Sessions, Bilingual Stories, Proverbs & Idioms,
-- Explore Yorùbá Cultural Articles, and Searchable Knowledge Library Entries.

-- 1. Languages Registry Table
CREATE TABLE IF NOT EXISTS public.languages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    native_name TEXT NOT NULL,
    description TEXT,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    is_default BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed default Yorùbá language
INSERT INTO public.languages (code, name, native_name, description, is_active, is_default)
VALUES (
    'yo',
    'Yorùbá',
    'Èdè Yorùbá',
    'Tonal West African language spoken across southwestern Nigeria, Benin, Togo, and the global diaspora.',
    TRUE,
    TRUE
)
ON CONFLICT (code) DO NOTHING;

-- 2. Add Multi-Language Hook to Existing Courses Table
ALTER TABLE public.courses
ADD COLUMN IF NOT EXISTS language_id UUID REFERENCES public.languages(id) ON DELETE SET NULL;

UPDATE public.courses
SET language_id = (SELECT id FROM public.languages WHERE code = 'yo' LIMIT 1)
WHERE language_id IS NULL;

CREATE INDEX IF NOT EXISTS idx_courses_language_id ON public.courses(language_id);

-- 3. Daily Quick Learning Sessions Table
CREATE TABLE IF NOT EXISTS public.daily_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    language_id UUID NOT NULL REFERENCES public.languages(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    word_or_phrase TEXT NOT NULL,
    phonetic_guide TEXT,
    tone_pattern TEXT,
    english_meaning TEXT NOT NULL,
    usage_example_yoruba TEXT NOT NULL,
    usage_example_english TEXT NOT NULL,
    cultural_note TEXT,
    exercise_question TEXT NOT NULL,
    exercise_options JSONB NOT NULL DEFAULT '[]'::jsonb,
    exercise_correct_index INTEGER NOT NULL DEFAULT 0,
    publish_date DATE NOT NULL DEFAULT CURRENT_DATE,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Bilingual Stories Table
CREATE TABLE IF NOT EXISTS public.stories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    language_id UUID NOT NULL REFERENCES public.languages(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    level TEXT NOT NULL DEFAULT 'beginner' CHECK (level IN ('beginner', 'intermediate', 'advanced')),
    summary TEXT,
    yoruba_text TEXT NOT NULL,
    english_translation TEXT NOT NULL,
    cultural_explanation TEXT,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Proverbs & Idioms Table
CREATE TABLE IF NOT EXISTS public.proverbs_idioms (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    language_id UUID NOT NULL REFERENCES public.languages(id) ON DELETE CASCADE,
    entry_type TEXT NOT NULL DEFAULT 'proverb' CHECK (entry_type IN ('proverb', 'idiom')),
    yoruba_text TEXT NOT NULL,
    literal_translation TEXT NOT NULL,
    english_meaning TEXT NOT NULL,
    cultural_usage TEXT,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Explore Yorùbá Cultural Articles Table
CREATE TABLE IF NOT EXISTS public.cultural_articles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    language_id UUID NOT NULL REFERENCES public.languages(id) ON DELETE CASCADE,
    category TEXT NOT NULL DEFAULT 'culture' CHECK (category IN ('culture', 'traditions', 'names', 'heritage')),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    summary TEXT NOT NULL,
    body TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Searchable Knowledge Library & Verified Glossary Table
CREATE TABLE IF NOT EXISTS public.knowledge_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    language_id UUID NOT NULL REFERENCES public.languages(id) ON DELETE CASCADE,
    term TEXT NOT NULL,
    english_translation TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'vocabulary' CHECK (category IN ('vocabulary', 'expression', 'grammar', 'naming', 'etiquette')),
    part_of_speech TEXT,
    tone_breakdown TEXT,
    example_yoruba TEXT,
    example_english TEXT,
    cultural_note TEXT,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Performance Indexes
CREATE INDEX IF NOT EXISTS idx_daily_sessions_status ON public.daily_sessions(status, publish_date DESC);
CREATE INDEX IF NOT EXISTS idx_stories_slug_status ON public.stories(slug, status);
CREATE INDEX IF NOT EXISTS idx_proverbs_status ON public.proverbs_idioms(entry_type, status);
CREATE INDEX IF NOT EXISTS idx_cultural_articles_slug_status ON public.cultural_articles(slug, status);
CREATE INDEX IF NOT EXISTS idx_knowledge_entries_term ON public.knowledge_entries(term, status);

-- Enable Row Level Security
ALTER TABLE public.languages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.proverbs_idioms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cultural_articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.knowledge_entries ENABLE ROW LEVEL SECURITY;

-- Public Read Policies (Published / Active Only)
CREATE POLICY "Active languages are viewable by everyone"
    ON public.languages FOR SELECT
    USING (is_active = TRUE OR public.is_admin(auth.uid()));

CREATE POLICY "Admins can manage languages"
    ON public.languages FOR ALL
    USING (public.is_admin(auth.uid()));

CREATE POLICY "Published daily sessions are viewable by everyone"
    ON public.daily_sessions FOR SELECT
    USING (status = 'published' OR public.is_admin(auth.uid()));

CREATE POLICY "Admins can manage daily sessions"
    ON public.daily_sessions FOR ALL
    USING (public.is_admin(auth.uid()));

CREATE POLICY "Published stories are viewable by everyone"
    ON public.stories FOR SELECT
    USING (status = 'published' OR public.is_admin(auth.uid()));

CREATE POLICY "Admins can manage stories"
    ON public.stories FOR ALL
    USING (public.is_admin(auth.uid()));

CREATE POLICY "Published proverbs are viewable by everyone"
    ON public.proverbs_idioms FOR SELECT
    USING (status = 'published' OR public.is_admin(auth.uid()));

CREATE POLICY "Admins can manage proverbs"
    ON public.proverbs_idioms FOR ALL
    USING (public.is_admin(auth.uid()));

CREATE POLICY "Published cultural articles are viewable by everyone"
    ON public.cultural_articles FOR SELECT
    USING (status = 'published' OR public.is_admin(auth.uid()));

CREATE POLICY "Admins can manage cultural articles"
    ON public.cultural_articles FOR ALL
    USING (public.is_admin(auth.uid()));

CREATE POLICY "Published knowledge entries are viewable by everyone"
    ON public.knowledge_entries FOR SELECT
    USING (status = 'published' OR public.is_admin(auth.uid()));

CREATE POLICY "Admins can manage knowledge entries"
    ON public.knowledge_entries FOR ALL
    USING (public.is_admin(auth.uid()));
