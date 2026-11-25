import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ShieldCheck, Lock, PlayCircle, BookOpen } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { getLessonContent } from '@/features/learning/actions';
import { getCurriculumWithProgress } from '@/features/learning/queries';
import { LessonPlayer } from '@/components/learning/lesson-player';
import { LessonSidebar } from '@/components/learning/lesson-sidebar';
import { LessonProgressButton } from '@/components/learning/lesson-progress-button';
import { ToneDrillCard } from '@/components/learning/tone-drill-card';
import { ResourceDownloadList } from '@/components/learning/resource-download-list';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export const dynamic = 'force-dynamic';

interface LearnCoursePageProps {
  params: Promise<{ courseId: string }>;
  searchParams: Promise<{ lessonId?: string }>;
}

export default async function LearnCoursePage({ params, searchParams }: LearnCoursePageProps) {
  const { courseId } = await params;
  const { lessonId } = await searchParams;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Fetch full curriculum outline and student progress
  const curriculum = await getCurriculumWithProgress(courseId, user?.id);

  if (!curriculum.course) {
    notFound();
  }

  // Determine current active lesson
  const currentLessonId = lessonId || curriculum.nextLessonId || 'les-1';
  const lessonData = await getLessonContent(currentLessonId, courseId);

  // Flatten lessons to calculate next and previous lesson navigation
  const allLessons = curriculum.modules.flatMap((m) => m.lessons);
  const currentIdx = allLessons.findIndex((l) => l.id === currentLessonId);
  const prevLesson = currentIdx > 0 ? allLessons[currentIdx - 1] : null;
  const nextLesson = currentIdx >= 0 && currentIdx < allLessons.length - 1 ? allLessons[currentIdx + 1] : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F0E7] text-[#35251F]">
      {/* Top Learning Navigation Bar */}
      <header className="sticky top-0 z-30 h-16 border-b border-[#E8D9C9] px-4 sm:px-8 flex items-center justify-between bg-white/95 backdrop-blur-md">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 text-xs font-medium text-[#82745F] hover:text-[#B96549] transition-colors shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back to Dashboard</span>
          </Link>
          <span className="text-[#E8D9C9]">|</span>
          <span className="text-xs sm:text-sm font-serif font-bold text-[#35251F] truncate">
            {curriculum.course.title}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Badge
            variant="secondary"
            className="text-[11px] font-sans gap-1 bg-[#F6F0E7] text-[#B96549] border-[#E8D9C9]"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Lifetime Enrolment</span>
          </Badge>
        </div>
      </header>

      {/* Main Split Layout: Player on Left (8 cols), Curriculum on Right (4 cols) */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12">
        {/* Main Lesson Content Area (8 Cols) */}
        <div className="lg:col-span-8 p-6 sm:p-10 space-y-8 overflow-y-auto">
          {lessonData.canAccess ? (
            <div className="max-w-4xl mx-auto space-y-8">
              {/* Media Player Canvas */}
              <LessonPlayer
                title={lessonData.title}
                durationSeconds={lessonData.duration_seconds}
                videoPlaybackUrl={lessonData.videoPlaybackUrl}
              />

              {/* Lesson Title & Progress Toggle Action */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8D9C9] pb-6">
                <div className="space-y-1">
                  <span className="text-xs uppercase tracking-[0.18em] font-semibold text-[#B96549]">
                    {lessonData.module_title || 'Active Lesson'}
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#35251F]">
                    {lessonData.title}
                  </h1>
                </div>

                <div className="shrink-0">
                  <LessonProgressButton
                    lessonId={lessonData.id}
                    initialCompleted={lessonData.isCompleted}
                  />
                </div>
              </div>

              {/* Interactive Tone Drill Synthesizer */}
              <ToneDrillCard />

              {/* Lesson Text / Notes / Transcript */}
              {lessonData.body && (
                <div className="rounded-2xl border border-[#E8D9C9] bg-white p-7 sm:p-8 space-y-4 shadow-[0_2px_8px_rgba(53,37,31,0.02)]">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B96549]">
                    <BookOpen className="h-4 w-4" />
                    <span>Lesson Notes & Pronunciation Guide</span>
                  </div>
                  <div className="text-sm sm:text-base text-[#35251F] font-sans leading-relaxed whitespace-pre-line">
                    {lessonData.body}
                  </div>
                </div>
              )}

              {/* Protected Downloadable Learning Materials */}
              <ResourceDownloadList
                courseId={courseId}
                resources={lessonData.lesson_resources || []}
                canAccess={lessonData.canAccess}
              />

              {/* Lesson Navigation Footer (Previous / Next) */}
              <div className="pt-6 border-t border-[#E8D9C9] flex items-center justify-between gap-4">
                {prevLesson ? (
                  <Link href={`/learn/${courseId}?lessonId=${prevLesson.id}`}>
                    <Button variant="outline" size="sm" className="gap-2 border-[#E8D9C9] text-xs">
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span className="truncate max-w-[140px] sm:max-w-none">
                        Previous: {prevLesson.title}
                      </span>
                    </Button>
                  </Link>
                ) : (
                  <div />
                )}

                {nextLesson ? (
                  <Link href={`/learn/${courseId}?lessonId=${nextLesson.id}`}>
                    <Button variant="primary" size="sm" className="gap-2 text-xs">
                      <span className="truncate max-w-[140px] sm:max-w-none">
                        Next: {nextLesson.title}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                ) : (
                  <Link href="/dashboard">
                    <Button variant="secondary" size="sm" className="gap-2 text-xs">
                      <span>Course Complete • Return to Dashboard</span>
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          ) : (
            /* Restricted Access State */
            <div className="rounded-2xl border border-[#E8D9C9] bg-white p-12 text-center max-w-lg mx-auto my-12 space-y-4 shadow-sm">
              <div className="h-16 w-16 rounded-full bg-[#E8D9C9] text-[#B96549] flex items-center justify-center mx-auto">
                <Lock className="h-8 w-8" />
              </div>
              <h2 className="text-2xl font-serif font-bold text-[#35251F]">
                Course Enrolment Required
              </h2>
              <p className="text-sm text-[#82745F] leading-relaxed">
                {lessonData.error ||
                  'This lesson and its protected video/audio resources are exclusive to enrolled students. Enrol to unlock lifetime access.'}
              </p>
              <div className="pt-4">
                <Link href={`/courses/${curriculum.course.slug}`}>
                  <Button variant="primary">
                    View Course Details & Enrol
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar: Course Outline & Progress (4 Cols) */}
        <div className="lg:col-span-4 h-full border-t lg:border-t-0">
          <LessonSidebar
            courseId={courseId}
            courseTitle={curriculum.course.title}
            currentLessonId={currentLessonId}
            modules={curriculum.modules}
            progressPercentage={curriculum.progressPercentage}
            completedLessons={curriculum.completedLessons}
            totalLessons={curriculum.totalLessons}
          />
        </div>
      </div>
    </div>
  );
}
