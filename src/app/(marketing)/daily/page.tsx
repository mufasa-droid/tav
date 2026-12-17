import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { getDailySessions } from '@/features/cultural/queries';
import { DailyExerciseCard } from '@/components/cultural/daily-exercise-card';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Daily Yorùbá Practice — TAV Language Hub',
  description:
    'Short daily Yorùbá learning sessions featuring everyday words, expressions, tonal pronunciation guides, and quick interactive exercises.',
};

export default async function DailyPracticePage() {
  const sessions = await getDailySessions();
  const [featured, ...archive] = sessions;

  return (
    <div className="bg-[#F6F0E7] text-[#35251F] min-h-screen py-16 sm:py-24">
      <Container width="default" className="space-y-14">
        <div className="max-w-3xl">
          <SectionHeading
            eyebrow="Short Learning Sessions"
            title="Daily Yorùbá Practice"
            description="Build steady fluency in five minutes a day with curated words, polite expressions, Dó-Re-Mí tone patterns, and quick exercises."
          />
        </div>

        {featured ? (
          <div className="space-y-12">
            <DailyExerciseCard session={featured} isFeatured />

            {archive.length > 0 && (
              <section className="space-y-6 pt-6 border-t border-[#E8D9C9]">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#B96549]" />
                  <h2 className="text-2xl font-serif font-bold text-[#35251F]">
                    Recent Daily Sessions
                  </h2>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {archive.map((item) => (
                    <DailyExerciseCard key={item.id} session={item} />
                  ))}
                </div>
              </section>
            )}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#E8D9C9] bg-white p-12 text-center max-w-lg mx-auto space-y-4">
            <h2 className="text-xl font-serif font-bold text-[#35251F]">
              Daily Sessions Coming Soon
            </h2>
            <p className="text-sm text-[#82745F]">
              New short daily Yorùbá lessons are being prepared. Explore our full recorded courses
              in the meantime.
            </p>
            <Link href="/courses">
              <Button variant="primary" size="sm" className="gap-1.5">
                Explore Courses <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        )}
      </Container>
    </div>
  );
}
