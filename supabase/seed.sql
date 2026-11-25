-- TAV Language Hub - Seed Data
-- Provides baseline Yorùbá courses, modules, lessons, and live sessions

INSERT INTO public.courses (id, title, slug, short_description, description, level, price_amount, currency, status)
VALUES
(
    '11111111-1111-1111-1111-111111111111',
    'Yorùbá for Beginners: Greetings & Foundations',
    'yoruba-beginners-foundations',
    'Master basic Yorùbá conversational greetings, alphabet phonetics, and introductory tonal patterns.',
    'A step-by-step introduction to Yorùbá speaking, listening, and tone differentiation. Designed for complete beginners or heritage learners seeking structured language fundamentals.',
    'beginner',
    2500000, -- 25,000 NGN (in kobo)
    'NGN',
    'published'
),
(
    '22222222-2222-2222-2222-222222222222',
    'Conversational Yorùbá & Cultural Fluency',
    'conversational-yoruba-cultural-fluency',
    'Deepen conversational competence with family dialogues, marketplace interactions, and scheduled live speaking sessions.',
    'Build conversational confidence in everyday Yorùbá. Includes 6 comprehensive recorded modules, pronunciation drills, downloadable audio guides, and weekly live practice clinics.',
    'intermediate',
    4500000, -- 45,000 NGN (in kobo)
    'NGN',
    'published'
)
ON CONFLICT (id) DO NOTHING;

-- Modules for Course 1
INSERT INTO public.modules (id, course_id, title, description, sort_order)
VALUES
(
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    '11111111-1111-1111-1111-111111111111',
    'Module 1: The Yorùbá Alphabet and Tone Marks',
    'Understanding vowels, consonants, and the three tonal registers (Dó, Re, Mí).',
    1
),
(
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    '11111111-1111-1111-1111-111111111111',
    'Module 2: Essential Daily Greetings (Ẹ kú àárọ̀, Ẹ kú ìrọ̀lẹ́)',
    'Polite forms of address, morning, afternoon, and evening pleasantries.',
    2
)
ON CONFLICT (id) DO NOTHING;

-- Lessons for Module 1
INSERT INTO public.lessons (id, module_id, title, lesson_type, body, duration_seconds, is_preview, sort_order)
VALUES
(
    'a1111111-1111-1111-1111-111111111111',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'Introduction to Yorùbá Tones: Do Re Mi',
    'video',
    'In Yorùbá, pitch changes the meaning of a word completely. In this lesson we explore high (\'), mid (unmarked), and low (\\) tone accents with audio samples.',
    420,
    TRUE,
    1
),
(
    'a2222222-2222-2222-2222-222222222222',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'Vowel Harmony & Nasalized Sounds',
    'video',
    'Practice vocalizing Yorùbá oral and nasal vowels: a, e, ẹ, i, o, ọ, u, and an, ẹn, ịn, ọn, un.',
    560,
    FALSE,
    2
)
ON CONFLICT (id) DO NOTHING;
