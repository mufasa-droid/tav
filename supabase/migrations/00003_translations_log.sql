-- TAV Language Hub - Phase 9 Migration: Translation Logs & AI Translator Oversight
-- Stores anonymized or user-linked translation requests for admin review and Knowledge Library curation.

CREATE TABLE IF NOT EXISTS public.translation_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    language_id UUID REFERENCES public.languages(id) ON DELETE SET NULL,
    source_lang TEXT NOT NULL CHECK (source_lang IN ('en', 'yo')),
    target_lang TEXT NOT NULL CHECK (target_lang IN ('en', 'yo')),
    source_text TEXT NOT NULL,
    translated_text TEXT NOT NULL,
    provider TEXT NOT NULL DEFAULT 'gemini' CHECK (provider IN ('verified_library', 'gemini', 'fallback')),
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    is_promoted BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_translation_logs_created_at ON public.translation_logs(created_at DESC);

ALTER TABLE public.translation_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own translation logs"
    ON public.translation_logs FOR SELECT
    USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

CREATE POLICY "Admins can manage all translation logs"
    ON public.translation_logs FOR ALL
    USING (public.is_admin(auth.uid()));
