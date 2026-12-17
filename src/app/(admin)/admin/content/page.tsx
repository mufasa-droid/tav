import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getAdminCulturalContent } from '@/features/admin/content-actions';
import { CulturalCmsManager } from '@/components/admin/cultural-cms-manager';
import { Container } from '@/components/ui/container';
import { Badge } from '@/components/ui/badge';

export const dynamic = 'force-dynamic';

export default async function AdminCulturalContentPage() {
  const content = await getAdminCulturalContent();

  return (
    <div className="min-h-screen bg-[#F6F0E7] text-[#35251F] py-10 sm:py-16">
      <Container width="default" className="space-y-8">
        <div className="space-y-2 border-b border-[#E8D9C9] pb-6">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#82745F] hover:text-[#B96549] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Admin Center
          </Link>
          <div className="flex items-center gap-2.5">
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#B96549]">
              Cultural &amp; Knowledge CMS
            </span>
            <Badge variant="secondary" className="text-[10px]">
              Multi-Language Ready
            </Badge>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#35251F]">
            Manage Cultural Hub &amp; Library
          </h1>
          <p className="text-sm text-[#82745F] max-w-2xl">
            Publish and manage daily quick sessions, bilingual stories, proverbs &amp; idioms,
            Explore Yorùbá heritage articles, and verified Knowledge Library entries.
          </p>
        </div>

        <CulturalCmsManager
          dailySessions={content.dailySessions}
          stories={content.stories}
          proverbs={content.proverbs}
          articles={content.articles}
          knowledgeEntries={content.knowledgeEntries}
        />
      </Container>
    </div>
  );
}
