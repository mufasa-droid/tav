import type { Metadata } from 'next';
import Link from 'next/link';
import { Search, BookOpen, Quote, Compass, ArrowRight, Globe } from 'lucide-react';
import { getActiveLanguages, searchKnowledgeLibrary } from '@/features/cultural/queries';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Searchable Knowledge Library — TAV Language Hub',
  description:
    'Search verified Yorùbá vocabulary, tonal breakdowns, proverbs, bilingual stories, and cultural guides.',
};

interface LibraryPageProps {
  searchParams: Promise<{ q?: string; category?: string }>;
}

const LIBRARY_FILTERS = [
  { value: 'all', label: 'All Resources' },
  { value: 'glossary', label: 'Glossary & Vocabulary' },
  { value: 'proverbs', label: 'Proverbs & Idioms' },
  { value: 'stories', label: 'Stories' },
  { value: 'culture', label: 'Culture & Heritage' },
];

export default async function KnowledgeLibraryPage({ searchParams }: LibraryPageProps) {
  const { q, category } = await searchParams;
  const activeCategory = category ? category.toLowerCase() : 'all';
  const [languages, results] = await Promise.all([
    getActiveLanguages(),
    searchKnowledgeLibrary(q, activeCategory),
  ]);

  const totalResults =
    results.glossary.length +
    results.proverbs.length +
    results.stories.length +
    results.articles.length;

  return (
    <div className="bg-[#F6F0E7] text-[#35251F] min-h-screen py-16 sm:py-24">
      <Container width="default" className="space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <SectionHeading
              eyebrow="Knowledge Library"
              title="Search Yorùbá Words, Proverbs & Culture"
              description="Search across verified vocabulary, tonal guides, proverbs, bilingual stories, and cultural heritage articles — even without typing tone marks."
            />
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#E8D9C9] bg-white px-3.5 py-1.5 text-xs text-[#35251F] self-start md:self-auto shrink-0">
            <Globe className="h-3.5 w-3.5 text-[#B96549]" />
            <span>
              Active Language: <strong>{languages[0]?.name || 'Yorùbá'}</strong>
            </span>
          </div>
        </div>

        {/* Search Form & Category Tabs */}
        <div className="rounded-2xl border border-[#E8D9C9] bg-white p-6 space-y-5 shadow-xs">
          <form method="GET" action="/library" className="flex flex-col sm:flex-row gap-3">
            {activeCategory !== 'all' && (
              <input type="hidden" name="category" value={activeCategory} />
            )}
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-[#82745F] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <Input
                type="search"
                name="q"
                defaultValue={q || ''}
                placeholder="Search e.g. 'ọwọ́', 'thank you', 'names', 'suuru'..."
                className="pl-10 h-11"
              />
            </div>
            <Button type="submit" variant="primary" size="default" className="h-11 px-6">
              Search Library
            </Button>
          </form>

          <div className="flex flex-wrap gap-2">
            {LIBRARY_FILTERS.map((f) => {
              const isSelected = activeCategory === f.value;
              const params = new URLSearchParams();
              if (q) params.set('q', q);
              if (f.value !== 'all') params.set('category', f.value);
              const href = params.toString() ? `/library?${params.toString()}` : '/library';

              return (
                <Link
                  key={f.value}
                  href={href}
                  className={cn(
                    'px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors',
                    isSelected
                      ? 'bg-[#35251F] text-[#F6F0E7] border-[#35251F]'
                      : 'bg-[#F6F0E7]/50 text-[#35251F] border-[#E8D9C9] hover:bg-[#E8D9C9]/50'
                  )}
                >
                  {f.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Results Count */}
        <div className="text-xs text-[#82745F]">
          Showing <strong className="text-[#35251F]">{totalResults}</strong>{' '}
          {totalResults === 1 ? 'entry' : 'entries'}
          {q ? (
            <>
              {' '}
              matching &ldquo;<strong className="text-[#35251F]">{q}</strong>&rdquo;
            </>
          ) : null}
        </div>

        {totalResults === 0 && (
          <div className="rounded-2xl border border-[#E8D9C9] bg-white p-12 text-center max-w-lg mx-auto space-y-3">
            <h2 className="text-xl font-serif font-bold text-[#35251F]">No Matching Entries</h2>
            <p className="text-sm text-[#82745F]">
              Try a broader keyword or reset the category filter to browse all verified entries.
            </p>
            <Link href="/library">
              <Button variant="outline" size="sm">
                Reset Search
              </Button>
            </Link>
          </div>
        )}

        {/* 1. Verified Glossary Entries */}
        {results.glossary.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl font-serif font-bold text-[#35251F] flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#B96549]" /> Verified Glossary & Vocabulary
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {results.glossary.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-2xl border border-[#E8D9C9] bg-white p-6 space-y-3 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-xl font-serif font-bold text-[#35251F]">{entry.term}</h3>
                      <p className="text-sm font-medium text-[#B96549]">
                        {entry.english_translation}
                      </p>
                    </div>
                    <Badge variant="secondary" className="text-[10px] uppercase">
                      {entry.part_of_speech || entry.category}
                    </Badge>
                  </div>

                  {entry.tone_breakdown && (
                    <p className="text-xs font-mono text-[#82745F]">
                      Tones: {entry.tone_breakdown}
                    </p>
                  )}

                  {entry.example_yoruba && (
                    <div className="rounded-xl bg-[#F6F0E7]/60 border border-[#E8D9C9] p-3 text-xs space-y-0.5">
                      <p className="font-serif font-semibold text-[#35251F]">
                        &ldquo;{entry.example_yoruba}&rdquo;
                      </p>
                      <p className="text-[#82745F]">{entry.example_english}</p>
                    </div>
                  )}

                  {entry.cultural_note && (
                    <p className="text-xs text-[#82745F] leading-relaxed">{entry.cultural_note}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 2. Proverbs */}
        {results.proverbs.length > 0 && (
          <section className="space-y-4 pt-4 border-t border-[#E8D9C9]">
            <h2 className="text-xl font-serif font-bold text-[#35251F] flex items-center gap-2">
              <Quote className="h-4 w-4 text-[#B96549]" /> Proverbs & Idioms
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {results.proverbs.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl border border-[#E8D9C9] bg-white p-6 space-y-2 shadow-xs"
                >
                  <Badge variant="secondary" className="text-[10px] uppercase">
                    {p.entry_type}
                  </Badge>
                  <h3 className="text-lg font-serif font-bold text-[#35251F]">
                    &ldquo;{p.yoruba_text}&rdquo;
                  </h3>
                  <p className="text-xs text-[#82745F]">{p.english_meaning}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 3. Stories */}
        {results.stories.length > 0 && (
          <section className="space-y-4 pt-4 border-t border-[#E8D9C9]">
            <h2 className="text-xl font-serif font-bold text-[#35251F]">Bilingual Stories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {results.stories.map((s) => (
                <Link
                  key={s.id}
                  href={`/stories/${s.slug}`}
                  className="rounded-2xl border border-[#E8D9C9] bg-white p-6 flex items-center justify-between gap-4 hover:border-[#B96549] transition-colors"
                >
                  <div className="space-y-1">
                    <Badge variant="secondary" className="text-[10px] uppercase">
                      {s.level}
                    </Badge>
                    <h3 className="text-lg font-serif font-bold text-[#35251F]">{s.title}</h3>
                    {s.summary && <p className="text-xs text-[#82745F] line-clamp-2">{s.summary}</p>}
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#B96549] shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 4. Cultural Articles */}
        {results.articles.length > 0 && (
          <section className="space-y-4 pt-4 border-t border-[#E8D9C9]">
            <h2 className="text-xl font-serif font-bold text-[#35251F] flex items-center gap-2">
              <Compass className="h-4 w-4 text-[#B96549]" /> Culture & Heritage
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {results.articles.map((a) => (
                <Link
                  key={a.id}
                  href={`/explore/${a.slug}`}
                  className="rounded-2xl border border-[#E8D9C9] bg-white p-6 flex items-center justify-between gap-4 hover:border-[#B96549] transition-colors"
                >
                  <div className="space-y-1">
                    <Badge variant="secondary" className="text-[10px] uppercase">
                      {a.category}
                    </Badge>
                    <h3 className="text-lg font-serif font-bold text-[#35251F]">{a.title}</h3>
                    <p className="text-xs text-[#82745F] line-clamp-2">{a.summary}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#B96549] shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </Container>
    </div>
  );
}
