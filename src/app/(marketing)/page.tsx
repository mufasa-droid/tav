import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen, Clock, CheckCircle2, Shield, Sparkles, Volume2, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { getPublishedCourses } from '@/features/courses/queries';
import { getDailySessions } from '@/features/cultural/queries';
import { CourseCard } from '@/components/courses/course-card';

export const metadata: Metadata = {
  title: 'TAV Language Hub — Master the Yorùbá Language',
  description:
    'A dedicated platform for authentic Yorùbá language education. Structured self-paced video modules, native tone drills, and perpetual lifetime access.',
  openGraph: {
    title: 'TAV Language Hub — Master the Yorùbá Language',
    description:
      'Structured self-paced video modules, native tone drills, and perpetual lifetime access to authentic Yorùbá language education.',
    type: 'website',
  },
};

export default async function HomePage() {
  const [courses, dailySessions] = await Promise.all([
    getPublishedCourses(),
    getDailySessions(),
  ]);
  const todaysSession = dailySessions[0];

  return (
    <div className="bg-[#F6F0E7] text-[#35251F]">
      {/* 1. Hero Section */}
      <section className="relative pt-20 pb-24 lg:pt-28 lg:pb-32 border-b border-[#E8D9C9] overflow-hidden">
        <Container width="default">
          <div className="max-w-3xl mx-auto text-center space-y-7">
            {/* Tag / Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E8D9C9] bg-white px-4 py-1.5 text-xs font-medium text-[#35251F] shadow-[0_1px_3px_rgba(53,37,31,0.04)]">
              <span className="h-2 w-2 rounded-full bg-[#B96549]" aria-hidden="true" />
              <span>Yorùbá Language Learning Platform</span>
            </div>

            {/* Typography-Led Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-[#35251F] leading-[1.12]">
              Speak, Understand, and Live the{' '}
              <span className="text-[#B96549] italic">Yorùbá</span> Language
            </h1>

            {/* Supporting Description */}
            <p className="text-lg sm:text-xl text-[#82745F] font-sans leading-relaxed max-w-2xl mx-auto">
              A structured, self-paced learning space created to guide learners and heritage speakers from first greetings to authentic conversational depth.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/courses" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full sm:w-auto gap-2 text-base">
                  Explore Courses <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/about" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto text-base">
                  Learn About TAV
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Introduction Section */}
      <section className="py-20 lg:py-28 border-b border-[#E8D9C9] bg-[#EFE8DE]/60">
        <Container width="narrow">
          <div className="space-y-6 text-center">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#B96549]">
              Introduction
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#35251F] leading-tight">
              A Living Language of Over 45 Million Voices
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-[#82745F] leading-relaxed pt-2">
              <p>
                Yorùbá is one of the most vibrant language traditions on earth, spoken across Southwestern Nigeria, Benin, Togo, and cherished throughout the global African diaspora. It is a language of deep philosophical poetry (*òwe*), musical cadence, and sacred generational memory.
              </p>
              <p>
                At TAV Language Hub, our purpose is simple: to make genuine Yorùbá language acquisition clear, structured, and accessible to anyone anywhere in the world—without the confusion of ad-hoc video clips or unreliable translations.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Featured Courses Section */}
      <section className="py-20 lg:py-28 border-b border-[#E8D9C9]">
        <Container width="default">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#B96549]">
                Curriculum
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#35251F] mt-2">
                Available Yorùbá Courses
              </h2>
              <p className="text-[#82745F] text-sm sm:text-base mt-2 max-w-xl">
                Every course is recorded by native speakers, structured into focused modules, and granted with perpetual lifetime access.
              </p>
            </div>
            <Link href="/courses" className="mt-4 sm:mt-0">
              <Button variant="outline" size="sm" className="gap-1.5">
                View All Courses <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>

          {courses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E8D9C9] bg-white p-12 text-center max-w-xl mx-auto space-y-4">
              <BookOpen className="h-10 w-10 text-[#82745F] mx-auto" />
              <h3 className="text-xl font-serif font-bold text-[#35251F]">
                New Courses in Preparation
              </h3>
              <p className="text-sm text-[#82745F] leading-relaxed">
                Our curriculum team is currently preparing new published courses. Please check back soon or explore our learning methodology.
              </p>
              <Link href="/about">
                <Button variant="outline" size="sm" className="mt-2">
                  Read About TAV
                </Button>
              </Link>
            </div>
          )}
        </Container>
      </section>

      {/* 4. Learning Approach Section */}
      <section className="py-20 lg:py-28 border-b border-[#E8D9C9] bg-white">
        <Container width="default">
          <SectionHeading
            eyebrow="Methodology"
            title="The Self-Paced Learning Experience"
            description="Clear, modular lessons engineered for retention. Learn at your own pace without pressure or artificial deadlines."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 sm:mt-16">
            {/* Approach Card 1 */}
            <div className="p-8 rounded-xl border border-[#E8D9C9] bg-[#F6F0E7]/40 space-y-4">
              <div className="h-12 w-12 rounded-lg bg-[#E8D9C9] text-[#B96549] flex items-center justify-center shrink-0">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-[#35251F]">
                Structured Modular Steps
              </h3>
              <p className="text-sm text-[#82745F] leading-relaxed">
                Lessons build logically from foundational phonemes (vowels and consonants) into greetings, honorific address, and situational dialogues.
              </p>
            </div>

            {/* Approach Card 2 */}
            <div className="p-8 rounded-xl border border-[#E8D9C9] bg-[#F6F0E7]/40 space-y-4">
              <div className="h-12 w-12 rounded-lg bg-[#E8D9C9] text-[#B96549] flex items-center justify-center shrink-0">
                <Volume2 className="h-6 w-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-[#35251F]">
                Dedicated Tonal Training
              </h3>
              <p className="text-sm text-[#82745F] leading-relaxed">
                Yorùbá tones change word meanings entirely. We explicitly train your ear and voice on the three registers: Dó (low), Re (mid), and Mí (high).
              </p>
            </div>

            {/* Approach Card 3 */}
            <div className="p-8 rounded-xl border border-[#E8D9C9] bg-[#F6F0E7]/40 space-y-4">
              <div className="h-12 w-12 rounded-lg bg-[#E8D9C9] text-[#B96549] flex items-center justify-center shrink-0">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-[#35251F]">
                Perpetual Lifetime Access
              </h3>
              <p className="text-sm text-[#82745F] leading-relaxed">
                Once enrolled, your course never expires. Revisit recordings, review lesson materials, and progress at whatever pace fits your daily life.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Cultural Discovery & Knowledge Hub */}
      <section className="py-20 lg:py-28 border-b border-[#E8D9C9]">
        <Container width="default" className="space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Beyond Video Courses"
              title="Daily Practice & Cultural Discovery"
              description="TAV Language Hub brings together daily micro-sessions, bilingual stories, proverbs, heritage guides, and a searchable Knowledge Library."
            />
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link href="/translate">
                <Button variant="primary" size="sm" className="gap-1.5">
                  Open Translator <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
              <Link href="/library">
                <Button variant="outline" size="sm" className="gap-1.5">
                  Search Knowledge Library <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Today's Expression Spotlight */}
          {todaysSession && (
            <div className="rounded-2xl border border-[#E8D9C9] bg-[#35251F] text-[#F6F0E7] p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#DCC6AE]">
                  Today&apos;s Yorùbá Expression • {todaysSession.title}
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold">
                  {todaysSession.word_or_phrase} —{' '}
                  <span className="text-[#DCC6AE] font-normal">
                    {todaysSession.english_meaning}
                  </span>
                </h3>
                <p className="text-sm text-[#DCC6AE]/85">
                  &ldquo;{todaysSession.usage_example_yoruba}&rdquo; ({todaysSession.usage_example_english})
                </p>
              </div>
              <Link href="/daily" className="shrink-0">
                <Button variant="primary" size="lg" className="gap-2">
                  Try Today&apos;s Exercise <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          )}

          {/* 4 Cultural Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              href="/stories"
              className="rounded-2xl border border-[#E8D9C9] bg-white p-6 space-y-3 hover:border-[#B96549] transition-colors"
            >
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#B96549]">
                Ìtàn
              </span>
              <h3 className="font-serif font-bold text-xl text-[#35251F]">Bilingual Stories</h3>
              <p className="text-xs text-[#82745F] leading-relaxed">
                Read Yorùbá narratives side-by-side with English translations and cultural context.
              </p>
            </Link>

            <Link
              href="/proverbs"
              className="rounded-2xl border border-[#E8D9C9] bg-white p-6 space-y-3 hover:border-[#B96549] transition-colors"
            >
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#B96549]">
                Òwe
              </span>
              <h3 className="font-serif font-bold text-xl text-[#35251F]">Proverbs &amp; Idioms</h3>
              <p className="text-xs text-[#82745F] leading-relaxed">
                Explore literal and figurative wisdom behind classic Yorùbá proverbs.
              </p>
            </Link>

            <Link
              href="/explore"
              className="rounded-2xl border border-[#E8D9C9] bg-white p-6 space-y-3 hover:border-[#B96549] transition-colors"
            >
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#B96549]">
                Àṣà
              </span>
              <h3 className="font-serif font-bold text-xl text-[#35251F]">Explore Yorùbá</h3>
              <p className="text-xs text-[#82745F] leading-relaxed">
                Learn about Yorùbá names, talking drums, textiles, traditions, and heritage.
              </p>
            </Link>

            <Link
              href="/library"
              className="rounded-2xl border border-[#E8D9C9] bg-white p-6 space-y-3 hover:border-[#B96549] transition-colors"
            >
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#B96549]">
                Ìwé Ìmọ̀
              </span>
              <h3 className="font-serif font-bold text-xl text-[#35251F]">Knowledge Library</h3>
              <p className="text-xs text-[#82745F] leading-relaxed">
                Search verified vocabulary, tonal breakdowns, and cultural references anytime.
              </p>
            </Link>
          </div>
        </Container>
      </section>

      {/* 6. Cultural Connection Section */}
      <section className="py-20 lg:py-28 border-b border-[#E8D9C9]">
        <Container width="narrow">
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#B96549]">
                Cultural Connection
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#35251F]">
                More Than Words: A Worldview
              </h2>
            </div>

            <div className="p-8 sm:p-10 rounded-2xl bg-white border border-[#E8D9C9] shadow-[0_2px_12px_rgba(53,37,31,0.03)] space-y-5 text-sm sm:text-base text-[#82745F] leading-relaxed">
              <p>
                In Yorùbá culture, language is inseparable from communal ethos (*ìwà*) and mutual respect (*ọ̀wọ̀*). The way you greet an elder (*Ẹ kú àárọ̀ o*) is fundamentally distinct from the way you address a contemporary, reflecting centuries of social harmony and relational warmth.
              </p>
              <p>
                By learning proper orthography and pronunciation, you do not simply memorize vocabulary—you step into an authentic linguistic legacy that links past ancestors, living communities, and future generations.
              </p>

              <div className="pt-3 border-t border-[#E8D9C9] flex items-center gap-3">
                <Compass className="h-5 w-5 text-[#B96549] shrink-0" />
                <span className="text-xs sm:text-sm font-serif italic text-[#35251F]">
                  &ldquo;Èdè ẹni ni ìtàn ẹni&rdquo; — One&apos;s language is one&apos;s history.
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. Final CTA Section */}
      <section className="py-20 lg:py-28 bg-[#EFE8DE]/70">
        <Container width="narrow">
          <div className="text-center space-y-6">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#B96549]">
              Begin Your Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#35251F] leading-tight">
              Ready to Explore Our Yorùbá Curriculum?
            </h2>
            <p className="text-base sm:text-lg text-[#82745F] max-w-xl mx-auto leading-relaxed">
              Discover foundational modules or advance your conversational competence. Every course includes lifetime access and structured materials.
            </p>
            <div className="pt-2">
              <Link href="/courses">
                <Button variant="primary" size="lg" className="gap-2 text-base px-8 shadow-sm hover:shadow">
                  Browse Available Courses <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
