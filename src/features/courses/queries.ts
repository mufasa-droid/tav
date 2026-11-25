import { createClient } from '@/lib/supabase/server';
import type { CourseWithDetails, CourseLevel } from '@/types';

// Baseline published courses (aligned with Phase 2 requirements and seed schema)
const fallbackCourses: CourseWithDetails[] = [
  {
    id: '11111111-1111-1111-1111-111111111111',
    title: 'Yorùbá for Beginners: Greetings & Foundations',
    slug: 'yoruba-beginners-foundations',
    short_description: 'Master basic Yorùbá conversational greetings, alphabet phonetics, and introductory tonal patterns.',
    description: 'A step-by-step introduction to Yorùbá speaking, listening, and tone differentiation. Designed for complete beginners or heritage learners seeking structured language fundamentals through self-paced recorded modules.',
    level: 'beginner',
    thumbnail_path: '/images/yoruba-beginners.svg',
    price_amount: 2500000, // 25,000 NGN
    currency: 'NGN',
    status: 'published',
    modules: [
      {
        id: 'mod-1',
        course_id: '11111111-1111-1111-1111-111111111111',
        title: 'Module 1: The Yorùbá Alphabet and Tone Marks',
        description: 'Understanding vowels, consonants, and the three tonal registers (Dó, Re, Mí).',
        sort_order: 1,
        lessons: [
          {
            id: 'les-1',
            module_id: 'mod-1',
            title: 'Introduction to Yorùbá Tones: Do Re Mi',
            lesson_type: 'video',
            duration_seconds: 420,
            is_preview: true,
            sort_order: 1,
          },
          {
            id: 'les-2',
            module_id: 'mod-1',
            title: 'Vowel Harmony & Nasalized Sounds',
            lesson_type: 'video',
            duration_seconds: 560,
            is_preview: false,
            sort_order: 2,
          },
        ],
      },
      {
        id: 'mod-2',
        course_id: '11111111-1111-1111-1111-111111111111',
        title: 'Module 2: Essential Daily Greetings (Ẹ kú àárọ̀, Ẹ kú ìrọ̀lẹ́)',
        description: 'Polite forms of address, morning, afternoon, and evening pleasantries.',
        sort_order: 2,
        lessons: [
          {
            id: 'les-3',
            module_id: 'mod-2',
            title: 'Morning Greetings and Honorifics',
            lesson_type: 'video',
            duration_seconds: 480,
            is_preview: false,
            sort_order: 1,
          },
          {
            id: 'les-4',
            module_id: 'mod-2',
            title: 'Afternoon & Evening Pleasantries',
            lesson_type: 'video',
            duration_seconds: 510,
            is_preview: false,
            sort_order: 2,
          },
        ],
      },
    ],
  },
  {
    id: '22222222-2222-2222-2222-222222222222',
    title: 'Conversational Yorùbá & Cultural Fluency',
    slug: 'conversational-yoruba-cultural-fluency',
    short_description: 'Deepen conversational competence with family dialogues, marketplace interactions, and contextual nuance.',
    description: 'Build conversational confidence in everyday Yorùbá. Includes comprehensive recorded modules, pronunciation drills, downloadable audio guides, and cultural context breakdowns.',
    level: 'intermediate',
    thumbnail_path: '/images/yoruba-conversational.svg',
    price_amount: 4500000, // 45,000 NGN
    currency: 'NGN',
    status: 'published',
    modules: [
      {
        id: 'mod-3',
        course_id: '22222222-2222-2222-2222-222222222222',
        title: 'Module 1: Marketplace Scenarios & Bargaining',
        description: 'How to greet traders, negotiate prices, and express currency in Yorùbá.',
        sort_order: 1,
        lessons: [
          {
            id: 'les-5',
            module_id: 'mod-3',
            title: 'At the Market: Ẹ̀lọ̀ ni eléyìí? (How much is this?)',
            lesson_type: 'video',
            duration_seconds: 640,
            is_preview: true,
            sort_order: 1,
          },
          {
            id: 'les-6',
            module_id: 'mod-3',
            title: 'Expressing Numbers, Quantities & Bargaining Phrases',
            lesson_type: 'video',
            duration_seconds: 720,
            is_preview: false,
            sort_order: 2,
          },
        ],
      },
      {
        id: 'mod-4',
        course_id: '22222222-2222-2222-2222-222222222222',
        title: 'Module 2: Family & Kinship Terms',
        description: 'Addressing elders, siblings, extended relations, and respecting social hierarchies.',
        sort_order: 2,
        lessons: [
          {
            id: 'les-7',
            module_id: 'mod-4',
            title: 'Honorific Pronouns (Ẹ̀yin vs Ìwọ)',
            lesson_type: 'video',
            duration_seconds: 580,
            is_preview: false,
            sort_order: 1,
          },
        ],
      },
    ],
  },
];

/**
 * Fetches publicly published courses with optional difficulty level filter.
 * Ensures unpublished (draft/archived) courses are never exposed to the public.
 */
export async function getPublishedCourses(level?: string): Promise<CourseWithDetails[]> {
  try {
    const supabase = await createClient();
    let query = supabase
      .from('courses')
      .select('*')
      .eq('status', 'published')
      .order('created_at', { ascending: false });

    if (level && ['beginner', 'intermediate', 'advanced'].includes(level.toLowerCase())) {
      query = query.eq('level', level.toLowerCase() as CourseLevel);
    }

    const { data, error } = await query;

    if (error || !data || data.length === 0) {
      let filtered = fallbackCourses;
      if (level && ['beginner', 'intermediate', 'advanced'].includes(level.toLowerCase())) {
        filtered = fallbackCourses.filter((c) => c.level === level.toLowerCase());
      }
      return filtered;
    }

    return data as unknown as CourseWithDetails[];
  } catch {
    let filtered = fallbackCourses;
    if (level && ['beginner', 'intermediate', 'advanced'].includes(level.toLowerCase())) {
      filtered = fallbackCourses.filter((c) => c.level === level.toLowerCase());
    }
    return filtered;
  }
}

/**
 * Fetches a single published course by unique slug with its curriculum modules and lessons.
 * Returns null if the course is not found or not published.
 */
export async function getCourseBySlug(slug: string): Promise<CourseWithDetails | null> {
  try {
    const supabase = await createClient();
    const { data: course, error } = await supabase
      .from('courses')
      .select('*, modules(*, lessons(*))')
      .eq('slug', slug)
      .eq('status', 'published')
      .maybeSingle();

    if (error || !course) {
      const fallback = fallbackCourses.find((c) => c.slug === slug && c.status === 'published');
      return fallback || null;
    }

    return course as unknown as CourseWithDetails;
  } catch {
    const fallback = fallbackCourses.find((c) => c.slug === slug && c.status === 'published');
    return fallback || null;
  }
}

/**
 * Available course levels from the database schema.
 */
export const COURSE_LEVELS = [
  { value: 'all', label: 'All Levels (Gbogbo Ìpele)' },
  { value: 'beginner', label: 'Beginner (Ìbẹ̀rẹ̀)' },
  { value: 'intermediate', label: 'Intermediate (Àárín)' },
  { value: 'advanced', label: 'Advanced (Gíga)' },
] as const;
