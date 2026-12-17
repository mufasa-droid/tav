import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getCulturalArticleBySlug } from '@/features/cultural/queries';
import { Container } from '@/components/ui/container';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface ExploreArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ExploreArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getCulturalArticleBySlug(slug);
  if (!article) {
    return { title: 'Article Not Found — TAV Language Hub' };
  }
  return {
    title: `${article.title} — TAV Language Hub`,
    description: article.summary,
  };
}

export default async function ExploreArticlePage({ params }: ExploreArticlePageProps) {
  const { slug } = await params;
  const article = await getCulturalArticleBySlug(slug);

  if (!article || article.status !== 'published') {
    notFound();
  }

  return (
    <div className="bg-[#F6F0E7] text-[#35251F] min-h-screen py-12 sm:py-20">
      <Container width="default" className="max-w-3xl space-y-8">
        <div>
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#82745F] hover:text-[#B96549] transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Explore Yorùbá
          </Link>

          <div className="space-y-3">
            <Badge variant="secondary" className="text-xs uppercase tracking-wider">
              {article.category}
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#35251F] leading-tight">
              {article.title}
            </h1>
            <p className="text-base sm:text-lg text-[#82745F] leading-relaxed">
              {article.summary}
            </p>
          </div>
        </div>

        <article className="rounded-2xl border border-[#E8D9C9] bg-white p-7 sm:p-10 shadow-xs">
          <div className="text-sm sm:text-base text-[#35251F] leading-relaxed whitespace-pre-line">
            {article.body}
          </div>
        </article>

        <div className="rounded-2xl border border-[#E8D9C9] bg-[#35251F] text-[#F6F0E7] p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-serif font-bold text-lg">Ready to Practice Speaking?</h2>
            <p className="text-xs text-[#DCC6AE]">
              Explore structured self-paced courses or try today&apos;s 5-minute session.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link href="/daily">
              <Button variant="secondary" size="sm">
                Daily Practice
              </Button>
            </Link>
            <Link href="/courses">
              <Button variant="primary" size="sm">
                Browse Courses
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
