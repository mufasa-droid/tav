-- TAV Language Hub - Initial Schema Migration (MVP)
-- Clean Yorùbá learning platform with self-paced recorded lessons, tone drills, and lifetime access.
-- Live classes, cohorts, and subscription tiers are deferred to post-MVP releases.

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT,
    avatar_path TEXT,
    role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'instructor', 'admin')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Courses Table (Lifetime Access)
CREATE TABLE IF NOT EXISTS public.courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    short_description TEXT,
    description TEXT,
    level TEXT NOT NULL DEFAULT 'beginner' CHECK (level IN ('beginner', 'intermediate', 'advanced')),
    thumbnail_path TEXT,
    price_amount INTEGER NOT NULL DEFAULT 0, -- minor currency units (e.g. kobo or cents)
    currency TEXT NOT NULL DEFAULT 'NGN',
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Modules Table
CREATE TABLE IF NOT EXISTS public.modules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Lessons Table
CREATE TABLE IF NOT EXISTS public.lessons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    module_id UUID NOT NULL REFERENCES public.modules(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    lesson_type TEXT NOT NULL DEFAULT 'video' CHECK (lesson_type IN ('video', 'audio', 'text')),
    body TEXT,
    video_provider TEXT,
    video_asset_id TEXT,
    duration_seconds INTEGER,
    is_preview BOOLEAN NOT NULL DEFAULT FALSE,
    status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Lesson Resources Table (Protected Downloads)
CREATE TABLE IF NOT EXISTS public.lesson_resources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    storage_path TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    is_downloadable BOOLEAN NOT NULL DEFAULT TRUE,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Payments Table (Paystack Transactions)
CREATE TABLE IF NOT EXISTS public.payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE RESTRICT,
    provider TEXT NOT NULL DEFAULT 'paystack',
    provider_reference TEXT UNIQUE NOT NULL,
    amount INTEGER NOT NULL,
    currency TEXT NOT NULL DEFAULT 'NGN',
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'successful', 'failed', 'refunded')),
    verified_at TIMESTAMPTZ,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Enrolments Table (Perpetual Lifetime Access)
CREATE TABLE IF NOT EXISTS public.enrolments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE RESTRICT,
    payment_id UUID REFERENCES public.payments(id) ON DELETE SET NULL,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'revoked')),
    starts_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    granted_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_user_course_enrolment UNIQUE (user_id, course_id)
);

-- 8. Lesson Progress Table
CREATE TABLE IF NOT EXISTS public.lesson_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'not_started' CHECK (status IN ('not_started', 'in_progress', 'completed')),
    last_position_seconds INTEGER DEFAULT 0,
    completed_at TIMESTAMPTZ,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_user_lesson_progress UNIQUE (user_id, lesson_id)
);

-- 9. Payment Webhook Events Table (Idempotent Webhook Log)
CREATE TABLE IF NOT EXISTS public.payment_webhook_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    provider TEXT NOT NULL,
    provider_event_id TEXT NOT NULL,
    payload JSONB NOT NULL,
    received_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    processed_at TIMESTAMPTZ,
    processing_status TEXT NOT NULL DEFAULT 'pending' CHECK (processing_status IN ('pending', 'processed', 'failed', 'ignored')),
    error_message TEXT,
    CONSTRAINT unique_provider_event UNIQUE (provider, provider_event_id)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_courses_slug ON public.courses(slug);
CREATE INDEX IF NOT EXISTS idx_courses_status ON public.courses(status);
CREATE INDEX IF NOT EXISTS idx_modules_course_id ON public.modules(course_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_lessons_module_id ON public.lessons(module_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_payments_user_id ON public.payments(user_id);
CREATE INDEX IF NOT EXISTS idx_payments_provider_ref ON public.payments(provider_reference);
CREATE INDEX IF NOT EXISTS idx_enrolments_user_id ON public.enrolments(user_id);
CREATE INDEX IF NOT EXISTS idx_enrolments_course_id ON public.enrolments(course_id);
CREATE INDEX IF NOT EXISTS idx_lesson_progress_user_id ON public.lesson_progress(user_id);

-- Helper functions
CREATE OR REPLACE FUNCTION public.is_admin(user_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
    SELECT EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = user_id AND role = 'admin'
    );
$$;

-- Lifetime access entitlement check
CREATE OR REPLACE FUNCTION public.is_enrolled(user_id UUID, course_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
    SELECT EXISTS (
        SELECT 1 FROM public.enrolments
        WHERE user_id = is_enrolled.user_id
          AND course_id = is_enrolled.course_id
          AND status = 'active'
    );
$$;

-- Trigger to create profile upon user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    INSERT INTO public.profiles (id, full_name, role)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
        'student'
    )
    ON CONFLICT (id) DO NOTHING;
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enrolments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_webhook_events ENABLE ROW LEVEL SECURITY;

-- RLS: Profiles
CREATE POLICY "Public profiles can be viewed by anyone"
    ON public.profiles FOR SELECT
    USING (TRUE);

CREATE POLICY "Users can update their own profile fields"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = id)
    WITH CHECK (
        auth.uid() = id
        AND role = (SELECT role FROM public.profiles WHERE id = auth.uid()) -- Prevents self-promotion
    );

CREATE POLICY "Admins have full access to profiles"
    ON public.profiles FOR ALL
    USING (public.is_admin(auth.uid()));

-- RLS: Courses
CREATE POLICY "Published courses are viewable by everyone"
    ON public.courses FOR SELECT
    USING (status = 'published' OR public.is_admin(auth.uid()));

CREATE POLICY "Admins can manage courses"
    ON public.courses FOR ALL
    USING (public.is_admin(auth.uid()));

-- RLS: Modules
CREATE POLICY "Modules viewable if course is published or user is enrolled or admin"
    ON public.modules FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.courses c
            WHERE c.id = modules.course_id AND c.status = 'published'
        )
        OR public.is_admin(auth.uid())
    );

CREATE POLICY "Admins can manage modules"
    ON public.modules FOR ALL
    USING (public.is_admin(auth.uid()));

-- RLS: Lessons
CREATE POLICY "Preview lessons are viewable by everyone"
    ON public.lessons FOR SELECT
    USING (
        is_preview = TRUE
        AND EXISTS (
            SELECT 1 FROM public.modules m
            JOIN public.courses c ON c.id = m.course_id
            WHERE m.id = lessons.module_id AND c.status = 'published'
        )
    );

CREATE POLICY "Enrolled students can view lessons"
    ON public.lessons FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.modules m
            WHERE m.id = lessons.module_id
              AND public.is_enrolled(auth.uid(), m.course_id)
        )
        OR public.is_admin(auth.uid())
    );

CREATE POLICY "Admins can manage lessons"
    ON public.lessons FOR ALL
    USING (public.is_admin(auth.uid()));

-- RLS: Lesson Resources
CREATE POLICY "Enrolled students and admins can view resources"
    ON public.lesson_resources FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.lessons l
            JOIN public.modules m ON m.id = l.module_id
            WHERE l.id = lesson_resources.lesson_id
              AND (public.is_enrolled(auth.uid(), m.course_id) OR l.is_preview = TRUE)
        )
        OR public.is_admin(auth.uid())
    );

CREATE POLICY "Admins can manage resources"
    ON public.lesson_resources FOR ALL
    USING (public.is_admin(auth.uid()));

-- RLS: Payments
CREATE POLICY "Users can view their own payments"
    ON public.payments FOR SELECT
    USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

-- RLS: Enrolments
CREATE POLICY "Users can view their own enrolments"
    ON public.enrolments FOR SELECT
    USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

CREATE POLICY "Admins can manage enrolments"
    ON public.enrolments FOR ALL
    USING (public.is_admin(auth.uid()));

-- RLS: Lesson Progress
CREATE POLICY "Users can manage their own lesson progress"
    ON public.lesson_progress FOR ALL
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all lesson progress"
    ON public.lesson_progress FOR SELECT
    USING (public.is_admin(auth.uid()));

-- RLS: Payment Webhook Events
CREATE POLICY "Admins only for payment webhook events"
    ON public.payment_webhook_events FOR ALL
    USING (public.is_admin(auth.uid()));

-- NOTE ON FUTURE LIVE SESSIONS:
-- The architecture is decoupled to allow adding `live_sessions` and `live_attendance` tables
-- in a subsequent release without altering the core `courses`, `payments`, or `enrolments` tables.
