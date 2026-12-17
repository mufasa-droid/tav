import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getStoryBySlug } from '@/features/cultural/queries';
import { StoryReader } from '@/components/cultural/story-reader';
import { Container } from '@/components/ui/container';
import { Badge } from '@/components/ui/badge';

interface StoryDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: StoryDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = await getStoryBySlug(slug);
  if (!story) {
    return { title: 'Story Not Found — TAV Language Hub' };
  }
  return {
    title: `${story.title} — TAV Language Hub`,
    description: story.summary || 'Bilingual Yorùbá story with cultural explanations.',
  };
}

export default async function StoryDetailPage({ params }: StoryDetailPageProps) {
  const { slug } = await params;
  const story = await getStoryBySlug(slug);

  if (!story || story.status !== 'published') {
    notFound();
  }

  return (
    <div className="bg-[#F6F0E7] text-[#35251F] min-h-screen py-12 sm:py-20">
      <Container width="default" className="max-w-4xl space-y-10">
        <div>
          <Link
            href="/stories"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#82745F] hover:text-[#B96549] transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Stories
          </Link>

          <div className="space-y-3">
            <Badge variant="secondary" className="text-xs uppercase tracking-wider">
              {story.level} • Bilingual Story
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#35251F] leading-tight">
              {story.title}
            </h1>
            {story.summary && (
              <p className="text-base sm:text-lg text-[#82745F] leading-relaxed">{story.summary}</p>
            )}
          </div>
        </div>

        <StoryReader
          yorubaText={story.yoruba_text}
          englishTranslation={story.english_translation}
          culturalExplanation={story.cultural_explanation}
        />
      </Container>
    </div>
  );
}
