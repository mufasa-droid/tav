import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Globe,
  Lock,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { getCourseBySlug, getPublishedCourses } from '@/features/courses/queries';
import { createClient } from '@/lib/supabase/server';
import { isUserEnrolled } from '@/features/enrolments/service';
import { CheckoutButton } from '@/components/courses/checkout-button';
import { formatCurrency, formatDuration } from '@/lib/utils';
import type { CourseLevel } from '@/types';

export const dynamic = 'force-dynamic';

interface CourseDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const courses = await getPublishedCourses();
  return courses.map((course) => ({
    slug: course.slug,
  }));
}

export async function generateMetadata({ params }: CourseDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);

  if (!course) {
    return {
      title: 'Course Not Found — TAV Language Hub',
    };
  }

  const levelLabels: Record<string, string> = {
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
  };

  const levelName = levelLabels[course.level] || course.level;

  return {
    title: `${course.title} (${levelName}) — TAV Language Hub`,
    description:
      course.short_description ||
      course.description ||
      'Structured self-paced Yorùbá language course with lifetime access on TAV Language Hub.',
    openGraph: {
      title: `${course.title} — TAV Language Hub`,
      description:
        course.short_description ||
        course.description ||
        'Structured self-paced Yorùbá language course with lifetime access.',
      type: 'article',
      images: course.thumbnail_path ? [{ url: course.thumbnail_path }] : undefined,
    },
  };
}

export default async function CourseDetailPage({ params }: CourseDetailPageProps) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);

  // Return 404 if course does not exist or is not published
  if (!course || course.status !== 'published') {
    notFound();
  }

  let isSignedIn = false;
  let alreadyEnrolled = false;
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      isSignedIn = true;
      alreadyEnrolled = await isUserEnrolled(user.id, course.id);
    }
  } catch {
    // Unconfigured / offline dev fallback
  }

  const formattedPrice = formatCurrency(course.price_amount, course.currency);

  const levelLabels: Record<CourseLevel, { yoruba: string; english: string }> = {
    beginner: { yoruba: 'Ìbẹ̀rẹ̀', english: 'Beginner' },
    intermediate: { yoruba: 'Àárín', english: 'Intermediate' },
    advanced: { yoruba: 'Gíga', english: 'Advanced' },
  };

  const audienceDescriptions: Record<CourseLevel, string> = {
    beginner:
      'Ideal for complete beginners, diaspora heritage learners, and language enthusiasts seeking a solid foundation in alphabet phonetics, tonal marking rules, and polite everyday greetings.',
    intermediate:
      'Tailored for learners who understand foundational vocabulary and tone rules and wish to develop conversational fluency, idiomatic nuance, everyday interaction skills, and deeper cultural context.',
    advanced:
      'Designed for experienced speakers and advanced students aiming to master intricate tonal dynamics, proverbs (òwe), formal discourse, and idiomatic cultural fluency.',
  };

  const levelInfo = levelLabels[course.level] || { yoruba: 'Ìpele', english: course.level };
  const targetAudience =
    audienceDescriptions[course.level] ||
    'Learners committed to building authentic Yorùbá language competence at their own pace.';

  const modules = course.modules ?? [];
  const totalLessons = modules.reduce((sum, mod) => sum + (mod.lessons ? mod.lessons.length : 0), 0);
  const totalDurationSeconds = modules.reduce(
    (sum, mod) =>
      sum +
      (mod.lessons
        ? mod.lessons.reduce((sub, les) => sub + (les.duration_seconds || 0), 0)
        : 0),
    0
  );

  return (
    <div className="bg-[#F6F0E7] text-[#35251F] min-h-screen py-12 sm:py-20">
      <Container width="default">
        {/* Navigation Breadcrumb */}
        <div className="mb-8">
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#82745F] hover:text-[#B96549] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Course Catalogue
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Main Course Content (8 Cols) */}
          <div className="lg:col-span-8 space-y-12">
            {/* Header / Title Section */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="secondary" className="text-xs uppercase tracking-wider">
                  {levelInfo.yoruba} • {levelInfo.english}
                </Badge>
                <span className="text-xs text-[#82745F] font-mono">
                  {course.slug}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#35251F] leading-[1.18]">
                {course.title}
              </h1>

              {course.short_description && (
                <p className="text-base sm:text-lg text-[#82745F] font-sans leading-relaxed pt-1">
                  {course.short_description}
                </p>
              )}
            </div>

            {/* Course Visual Banner / Image */}
            {course.thumbnail_path && (
              <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-[#E8D9C9] shadow-sm bg-[#35251F]">
                <Image
                  src={course.thumbnail_path}
                  alt={course.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}

            {/* Detailed Course Description */}
            {course.description && (
              <div className="rounded-2xl border border-[#E8D9C9] bg-white p-7 sm:p-8 shadow-[0_2px_8px_rgba(53,37,31,0.02)] space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B96549]">
                  <BookOpen className="h-4 w-4" />
                  <span>Course Overview</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#35251F]">
                  About This Course
                </h2>
                <div className="text-sm sm:text-base text-[#82745F] font-sans leading-relaxed whitespace-pre-line">
                  {course.description}
                </div>
              </div>
            )}

            {/* Learning Outcomes (Derived directly from database module curriculum) */}
            {modules.length > 0 && (
              <div className="rounded-2xl border border-[#E8D9C9] bg-white p-7 sm:p-8 shadow-[0_2px_8px_rgba(53,37,31,0.02)] space-y-5">
                <div className="space-y-1">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B96549]">
                    Learning Outcomes
                  </span>
                  <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#35251F]">
                    What You Will Learn
                  </h3>
                  <p className="text-xs sm:text-sm text-[#82745F] font-sans">
                    Pedagogical competencies structured directly into this curriculum.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {modules.map((mod) => (
                    <div
                      key={mod.id}
                      className="flex items-start gap-3 p-4 rounded-xl bg-[#F6F0E7]/60 border border-[#E8D9C9]"
                    >
                      <CheckCircle2 className="h-5 w-5 text-[#B96549] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-[#35251F]">{mod.title}</p>
                        {mod.description && (
                          <p className="text-xs text-[#82745F] mt-1.5 leading-relaxed">
                            {mod.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Target Audience */}
            <div className="rounded-2xl border border-[#E8D9C9] bg-white p-7 sm:p-8 shadow-[0_2px_8px_rgba(53,37,31,0.02)] space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B96549]">
                <Users className="h-4 w-4" />
                <span>Audience & Level</span>
              </div>
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#35251F]">
                Who This Course Is For
              </h3>
              <p className="text-sm sm:text-base text-[#82745F] font-sans leading-relaxed">
                {targetAudience}
              </p>
            </div>

            {/* Curriculum Breakdown */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 border-b border-[#E8D9C9] pb-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B96549]">
                    Curriculum Structure
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#35251F] mt-1">
                    Modules & Lessons
                  </h2>
                </div>
                <div className="text-xs text-[#82745F] font-mono">
                  {modules.length} {modules.length === 1 ? 'Module' : 'Modules'} • {totalLessons}{' '}
                  {totalLessons === 1 ? 'Lesson' : 'Lessons'}
                  {totalDurationSeconds > 0 && ` • ${formatDuration(totalDurationSeconds)}`}
                </div>
              </div>

              {modules.length > 0 ? (
                <div className="space-y-5">
                  {modules.map((mod, idx) => (
                    <div
                      key={mod.id}
                      className="rounded-xl border border-[#E8D9C9] bg-white overflow-hidden shadow-sm"
                    >
                      <div className="bg-[#EFE8DE] px-6 py-4 border-b border-[#E8D9C9] flex items-start justify-between gap-4">
                        <div>
                          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#82745F]">
                            Module {mod.sort_order || idx + 1}
                          </span>
                          <h4 className="font-serif font-bold text-base sm:text-lg text-[#35251F] mt-0.5">
                            {mod.title}
                          </h4>
                          {mod.description && (
                            <p className="text-xs text-[#82745F] font-sans mt-1">
                              {mod.description}
                            </p>
                          )}
                        </div>
                        <span className="text-xs text-[#82745F] font-mono shrink-0">
                          {mod.lessons ? mod.lessons.length : 0} lessons
                        </span>
                      </div>

                      {mod.lessons && mod.lessons.length > 0 ? (
                        <div className="divide-y divide-[#E8D9C9]/50">
                          {mod.lessons.map((lesson) => (
                            <div
                              key={lesson.id}
                              className="flex items-center justify-between px-6 py-4 text-sm hover:bg-[#F6F0E7]/40 transition-colors"
                            >
                              <div className="flex items-center gap-3">
                                <PlayCircle className="h-4 w-4 text-[#B96549] shrink-0" />
                                <div>
                                  <span className="text-[#35251F] font-medium block">
                                    {lesson.title}
                                  </span>
                                  <span className="text-[11px] text-[#82745F] capitalize">
                                    {lesson.lesson_type} lesson
                                  </span>
                                </div>
                                {lesson.is_preview && (
                                  <Badge variant="terracotta" className="text-[10px] py-0 px-2 ml-2">
                                    Free Preview
                                  </Badge>
                                )}
                              </div>
                              {lesson.duration_seconds ? (
                                <span className="text-xs text-[#82745F] font-mono">
                                  {formatDuration(lesson.duration_seconds)}
                                </span>
                              ) : (
                                <Lock className="h-3.5 w-3.5 text-[#82745F]/50" />
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="px-6 py-4 text-xs text-[#82745F]">
                          Lessons for this module will be listed shortly.
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-[#E8D9C9] bg-white p-8 text-center text-sm text-[#82745F]">
                  Curriculum outline is being organized for this course.
                </div>
              )}
            </div>
          </div>

          {/* Enrolment & Lifetime Access Card (4 Cols - Sticky) */}
          <div className="lg:col-span-4 sticky top-28 space-y-6">
            <div className="rounded-2xl border border-[#E8D9C9] bg-white p-7 sm:p-8 shadow-[0_4px_24px_rgba(53,37,31,0.06)] space-y-6">
              <div className="border-b border-[#E8D9C9] pb-6 space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#82745F]">
                  Course Enrolment
                </span>
                <div className="text-3xl sm:text-4xl font-serif font-bold text-[#35251F]">
                  {formattedPrice}
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs text-[#B96549] font-medium bg-[#B96549]/10 px-2.5 py-1 rounded-full">
                  <Sparkles className="h-3 w-3" />
                  <span>One-Time Fee • Lifetime Access</span>
                </div>
              </div>

              {/* Enrolment & Checkout CTA */}
              <div className="space-y-3">
                {alreadyEnrolled ? (
                  <Link
                    href={`/learn/${course.id}`}
                    className="block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B96549]"
                  >
                    <Button
                      variant="primary"
                      size="lg"
                      className="w-full text-base font-medium shadow-sm hover:shadow gap-2"
                    >
                      <PlayCircle className="h-5 w-5" />
                      <span>Continue Learning</span>
                    </Button>
                  </Link>
                ) : isSignedIn ? (
                  <CheckoutButton
                    courseId={course.id}
                    courseSlug={course.slug}
                    priceFormatted={formattedPrice}
                  />
                ) : (
                  <>
                    <Link
                      href={`/sign-up?redirectTo=${encodeURIComponent(`/courses/${course.slug}`)}`}
                      className="block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B96549]"
                    >
                      <Button
                        variant="primary"
                        size="lg"
                        className="w-full text-base font-medium shadow-sm hover:shadow"
                      >
                        Sign Up to Enrol • {formattedPrice}
                      </Button>
                    </Link>

                    <p className="text-xs text-center text-[#82745F] leading-relaxed">
                      Already have an account?{' '}
                      <Link
                        href={`/sign-in?redirectTo=${encodeURIComponent(`/courses/${course.slug}`)}`}
                        className="text-[#B96549] underline underline-offset-2 hover:text-[#35251F]"
                      >
                        Sign in here
                      </Link>
                    </p>
                  </>
                )}
              </div>

              {/* Course Inclusions List */}
              <div className="space-y-3.5 text-sm text-[#35251F] font-sans border-t border-[#E8D9C9] pt-6">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#82745F] block">
                  Included with this course
                </span>

                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-[#B96549] shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-semibold block text-xs sm:text-sm">
                      Perpetual Lifetime Access
                    </strong>
                    <span className="text-xs text-[#82745F]">
                      Your enrolment never expires. Revisit lessons anytime.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <BookOpen className="h-4 w-4 text-[#B96549] shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-semibold block text-xs sm:text-sm">
                      Self-Paced Recorded Lessons
                    </strong>
                    <span className="text-xs text-[#82745F]">
                      Learn on your own schedule with step-by-step video guidance.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="h-4 w-4 text-[#B96549] shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-semibold block text-xs sm:text-sm">
                      Native Audio & Tone Drills
                    </strong>
                    <span className="text-xs text-[#82745F]">
                      Accurate Yorùbá pronunciation, vowels, and tone marks.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-4 w-4 text-[#B96549] shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-semibold block text-xs sm:text-sm">
                      Future Curriculum Updates
                    </strong>
                    <span className="text-xs text-[#82745F]">
                      All new lessons added to this course are yours at no extra fee.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Lifetime Access Assurance Box */}
            <div className="rounded-xl border border-[#DCC6AE] bg-[#E8D9C9]/30 p-5 space-y-2 text-xs text-[#82745F]">
              <span className="font-bold text-[#35251F] block text-sm">
                About Lifetime Access at TAV
              </span>
              <p className="leading-relaxed">
                When you enrol in any TAV Language Hub course, your access is permanent. We do not
                impose monthly subscriptions or expiry deadlines. You learn at your own pace, with
                unrestricted access to all recorded modules and materials.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
