import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, RefreshCw } from 'lucide-react';
import { getPublishedCourses, COURSE_LEVELS } from '@/features/courses/queries';
import { CourseCard } from '@/components/courses/course-card';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Course Catalogue — TAV Language Hub',
  description:
    'Explore structured Yorùbá language courses from foundational alphabet phonetics to fluent conversational dialogues. Every course includes lifetime access.',
  openGraph: {
    title: 'Course Catalogue — TAV Language Hub',
    description:
      'Explore structured Yorùbá language courses with perpetual lifetime access and native pronunciation drills.',
    type: 'website',
  },
};

interface CoursesPageProps {
  searchParams: Promise<{ level?: string }>;
}

export default async function CoursesPage({ searchParams }: CoursesPageProps) {
  const { level } = await searchParams;
  const activeLevel = level ? level.toLowerCase() : 'all';
  const courses = await getPublishedCourses(activeLevel === 'all' ? undefined : activeLevel);

  return (
    <div className="bg-[#F6F0E7] text-[#35251F] min-h-screen py-16 sm:py-24">
      <Container width="default">
        {/* Header & Introduction */}
        <div className="max-w-3xl mb-12">
          <SectionHeading
            eyebrow="Curriculum Catalogue"
            title="Explore Yorùbá Language Courses"
            description="All courses are self-paced, recorded by native instructors, and include perpetual lifetime access with downloadable study resources."
          />
        </div>

        {/* Level Filter Navigation (Derived directly from database level schema) */}
        <div className="mb-12 border-b border-[#E8D9C9] pb-6">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#82745F] block mb-3">
            Filter by Level
          </span>
          <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Course Level Filter">
            {COURSE_LEVELS.map((item) => {
              const isSelected = activeLevel === item.value;
              const href = item.value === 'all' ? '/courses' : `/courses?level=${item.value}`;

              return (
                <Link
                  key={item.value}
                  href={href}
                  className={cn(
                    'px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-150',
                    'border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B96549]',
                    isSelected
                      ? 'bg-[#35251F] text-[#F6F0E7] border-[#35251F] shadow-sm'
                      : 'bg-white text-[#35251F] border-[#E8D9C9] hover:bg-[#E8D9C9]/40 hover:border-[#DCC6AE]'
                  )}
                  role="tab"
                  aria-selected={isSelected}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Course Grid or Empty State */}
        {courses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#E8D9C9] bg-white p-12 sm:p-16 text-center max-w-xl mx-auto space-y-4 shadow-[0_2px_8px_rgba(53,37,31,0.02)]">
            <div className="h-14 w-14 rounded-full bg-[#E8D9C9] text-[#B96549] flex items-center justify-center mx-auto">
              <BookOpen className="h-7 w-7" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-[#35251F]">
              No Courses Found
            </h3>
            <p className="text-sm text-[#82745F] leading-relaxed max-w-md mx-auto">
              There are currently no published courses matching the &ldquo;{activeLevel}&rdquo; level filter.
              New curriculum modules are in active preparation.
            </p>
            <div className="pt-2">
              <Link href="/courses">
                <Button variant="outline" size="sm" className="gap-2">
                  <RefreshCw className="h-3.5 w-3.5" /> View All Courses
                </Button>
              </Link>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
