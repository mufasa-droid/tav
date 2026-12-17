import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
import { getCulturalArticles } from '@/features/cultural/queries';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Explore Yorùbá Culture & Heritage — TAV Language Hub',
  description:
    'Discover Yorùbá culture, traditions, naming meanings, talking drums, and heritage.',
};

interface ExplorePageProps {
  searchParams: Promise<{ category?: string }>;
}

const CATEGORIES = [
  { value: 'all', label: 'All Topics' },
  { value: 'culture', label: 'Culture' },
  { value: 'traditions', label: 'Traditions' },
  { value: 'names', label: 'Yorùbá Names' },
  { value: 'heritage', label: 'Heritage' },
];

export default async function ExploreYorubaPage({ searchParams }: ExplorePageProps) {
  const { category } = await searchParams;
  const activeCat = category ? category.toLowerCase() : 'all';
  const articles = await getCulturalArticles(activeCat === 'all' ? undefined : activeCat);

  return (
    <div className="bg-[#F6F0E7] text-[#35251F] min-h-screen py-16 sm:py-24">
      <Container width="default" className="space-y-12">
        <div className="max-w-3xl">
          <SectionHeading
            eyebrow="Àṣà àti Ìṣẹ̀dálẹ̀"
            title="Explore Yorùbá Culture & Heritage"
            description="Language lives inside history, naming, music, and daily etiquette. Explore the traditions that shape Èdè Yorùbá."
          />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2.5 border-b border-[#E8D9C9] pb-6">
          {CATEGORIES.map((item) => {
            const isSelected = activeCat === item.value;
            const href = item.value === 'all' ? '/explore' : `/explore?category=${item.value}`;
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

        {/* Quick Links to Sibling Cultural Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            href="/daily"
            className="rounded-xl border border-[#E8D9C9] bg-white p-5 hover:border-[#B96549] transition-colors flex items-center justify-between"
          >
            <div>
              <span className="text-[10px] uppercase tracking-wider font-semibold text-[#B96549]">
                5-Min Practice
              </span>
              <p className="font-serif font-bold text-base text-[#35251F]">Daily Sessions</p>
            </div>
            <ArrowRight className="h-4 w-4 text-[#82745F]" />
          </Link>
          <Link
            href="/proverbs"
            className="rounded-xl border border-[#E8D9C9] bg-white p-5 hover:border-[#B96549] transition-colors flex items-center justify-between"
          >
            <div>
              <span className="text-[10px] uppercase tracking-wider font-semibold text-[#B96549]">
                Òwe
              </span>
              <p className="font-serif font-bold text-base text-[#35251F]">Proverbs & Idioms</p>
            </div>
            <ArrowRight className="h-4 w-4 text-[#82745F]" />
          </Link>
          <Link
            href="/stories"
            className="rounded-xl border border-[#E8D9C9] bg-white p-5 hover:border-[#B96549] transition-colors flex items-center justify-between"
          >
            <div>
              <span className="text-[10px] uppercase tracking-wider font-semibold text-[#B96549]">
                Ìtàn
              </span>
              <p className="font-serif font-bold text-base text-[#35251F]">Bilingual Stories</p>
            </div>
            <ArrowRight className="h-4 w-4 text-[#82745F]" />
          </Link>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articles.map((article) => (
            <article
              key={article.id}
              className="rounded-2xl border border-[#E8D9C9] bg-white p-7 flex flex-col justify-between shadow-xs hover:border-[#B96549]/50 transition-all space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-[10px] uppercase tracking-wider">
                    {article.category}
                  </Badge>
                  <Compass className="h-4 w-4 text-[#B96549]" />
                </div>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#35251F] leading-snug">
                  {article.title}
                </h2>
                <p className="text-sm text-[#82745F] leading-relaxed">{article.summary}</p>
              </div>

              <div className="pt-4 border-t border-[#E8D9C9]/60 flex justify-end">
                <Link href={`/explore/${article.slug}`}>
                  <Button variant="primary" size="sm" className="gap-1.5">
                    Read Article <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </div>
  );
}
