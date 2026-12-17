import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { getPublishedStories } from '@/features/cultural/queries';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Yorùbá Stories & Translations — TAV Language Hub',
  description:
    'Read curated Yorùbá stories with side-by-side English translations and cultural explanations.',
};

interface StoriesPageProps {
  searchParams: Promise<{ level?: string }>;
}

const LEVELS = [
  { value: 'all', label: 'All Levels' },
  { value: 'beginner', label: 'Beginner (Ìbẹ̀rẹ̀)' },
  { value: 'intermediate', label: 'Intermediate (Àárín)' },
  { value: 'advanced', label: 'Advanced (Gíga)' },
];

export default async function StoriesPage({ searchParams }: StoriesPageProps) {
  const { level } = await searchParams;
  const activeLevel = level ? level.toLowerCase() : 'all';
  const stories = await getPublishedStories(activeLevel === 'all' ? undefined : activeLevel);

  return (
    <div className="bg-[#F6F0E7] text-[#35251F] min-h-screen py-16 sm:py-24">
      <Container width="default" className="space-y-12">
        <div className="max-w-3xl">
          <SectionHeading
            eyebrow="Bilingual Reading"
            title="Yorùbá Stories & Cultural Context"
            description="Read authentic everyday dialogues and narratives in Èdè Yorùbá with side-by-side English translations and cultural explanations."
          />
        </div>

        {/* Level Filter */}
        <div className="flex flex-wrap gap-2.5 border-b border-[#E8D9C9] pb-6">
          {LEVELS.map((item) => {
            const isSelected = activeLevel === item.value;
            const href = item.value === 'all' ? '/stories' : `/stories?level=${item.value}`;
            return (
              <Link
                key={item.value}
                href={href}
                className={cn(
                  'px-4 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors',
                  isSelected
                    ? 'bg-[#35251F] text-[#F6F0E7] border-[#35251F]'
                    : 'bg-white text-[#35251F] border-[#E8D9C9] hover:bg-[#E8D9C9]/40'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {stories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {stories.map((story) => (
              <article
                key={story.id}
                className="rounded-2xl border border-[#E8D9C9] bg-white p-7 flex flex-col justify-between shadow-xs hover:border-[#B96549]/50 transition-all space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="secondary" className="text-[10px] uppercase tracking-wider">
                      {story.level}
                    </Badge>
                    <BookOpen className="h-4 w-4 text-[#B96549]" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#35251F]">
                    {story.title}
                  </h2>
                  {story.summary && (
                    <p className="text-sm text-[#82745F] leading-relaxed">{story.summary}</p>
                  )}
                </div>

                <div className="pt-4 border-t border-[#E8D9C9]/60 flex items-center justify-between">
                  <span className="text-xs text-[#82745F]">Side-by-side translation</span>
                  <Link href={`/stories/${story.slug}`}>
                    <Button variant="primary" size="sm" className="gap-1.5">
                      Read Story <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#E8D9C9] bg-white p-12 text-center max-w-lg mx-auto space-y-4">
            <h3 className="text-xl font-serif font-bold text-[#35251F]">No Stories Found</h3>
            <p className="text-sm text-[#82745F]">
              No published stories match the &ldquo;{activeLevel}&rdquo; filter yet.
            </p>
            <Link href="/stories">
              <Button variant="outline" size="sm">
                View All Stories
              </Button>
            </Link>
          </div>
        )}
      </Container>
    </div>
  );
}
