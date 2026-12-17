import type { Metadata } from 'next';
import Link from 'next/link';
import { Quote, BookOpen } from 'lucide-react';
import { getPublishedProverbs } from '@/features/cultural/queries';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Yorùbá Proverbs & Idioms (Òwe) — TAV Language Hub',
  description:
    'Explore Yorùbá proverbs (Òwe) and idioms with literal translations, figurative meanings, and cultural usage.',
};

interface ProverbsPageProps {
  searchParams: Promise<{ type?: string }>;
}

const ENTRY_TYPES = [
  { value: 'all', label: 'All Entries' },
  { value: 'proverb', label: 'Proverbs (Òwe)' },
  { value: 'idiom', label: 'Idioms (Àkànlò Èdè)' },
];

export default async function ProverbsPage({ searchParams }: ProverbsPageProps) {
  const { type } = await searchParams;
  const activeType = type ? type.toLowerCase() : 'all';
  const proverbs = await getPublishedProverbs(activeType === 'all' ? undefined : activeType);

  return (
    <div className="bg-[#F6F0E7] text-[#35251F] min-h-screen py-16 sm:py-24">
      <Container width="default" className="space-y-12">
        <div className="max-w-3xl">
          <SectionHeading
            eyebrow="Òwe àti Àkànlò Èdè"
            title="Yorùbá Proverbs & Idioms"
            description="“Òwe l’ẹṣin ọ̀rọ̀” — Proverbs are the horses of speech. Discover timeless wisdom, literal translations, and when each expression is spoken."
          />
        </div>

        {/* Type Filter */}
        <div className="flex flex-wrap gap-2.5 border-b border-[#E8D9C9] pb-6">
          {ENTRY_TYPES.map((item) => {
            const isSelected = activeType === item.value;
            const href = item.value === 'all' ? '/proverbs' : `/proverbs?type=${item.value}`;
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {proverbs.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-[#E8D9C9] bg-white p-7 sm:p-8 shadow-xs space-y-5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-[10px] uppercase tracking-wider">
                    {item.entry_type}
                  </Badge>
                  <Quote className="h-5 w-5 text-[#B96549]/60" />
                </div>

                <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#35251F] leading-snug">
                  &ldquo;{item.yoruba_text}&rdquo;
                </h2>

                <div className="rounded-xl bg-[#F6F0E7]/70 border border-[#E8D9C9] p-4 space-y-2 text-xs sm:text-sm">
                  <p className="text-[#82745F]">
                    <strong className="text-[#35251F] uppercase text-[10px] tracking-wider block mb-0.5">
                      Literal Translation
                    </strong>
                    {item.literal_translation}
                  </p>
                  <p className="text-[#35251F] pt-1 border-t border-[#E8D9C9]/60">
                    <strong className="text-[#B96549] uppercase text-[10px] tracking-wider block mb-0.5">
                      Meaning
                    </strong>
                    {item.english_meaning}
                  </p>
                </div>
              </div>

              {item.cultural_usage && (
                <div className="pt-3 border-t border-[#E8D9C9]/60 flex items-start gap-2 text-xs text-[#82745F]">
                  <BookOpen className="h-4 w-4 text-[#B96549] shrink-0 mt-0.5" />
                  <span>{item.cultural_usage}</span>
                </div>
              )}
            </article>
          ))}
        </div>
      </Container>
    </div>
  );
}
