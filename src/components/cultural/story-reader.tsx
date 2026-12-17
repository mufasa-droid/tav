'use client';

import * as React from 'react';
import { BookOpen, Columns, AlignLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StoryReaderProps {
  yorubaText: string;
  englishTranslation: string;
  culturalExplanation: string | null;
}

export function StoryReader({
  yorubaText,
  englishTranslation,
  culturalExplanation,
}: StoryReaderProps) {
  const [viewMode, setViewMode] = React.useState<'parallel' | 'yoruba' | 'english'>('parallel');

  const yorubaParagraphs = yorubaText.split(/\n\n+/).filter(Boolean);
  const englishParagraphs = englishTranslation.split(/\n\n+/).filter(Boolean);

  return (
    <div className="space-y-8">
      {/* View Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8D9C9] pb-4">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#82745F]">
          Reading Mode
        </span>
        <div className="inline-flex rounded-xl border border-[#E8D9C9] bg-white p-1 gap-1">
          <button
            type="button"
            onClick={() => setViewMode('parallel')}
            className={cn(
              'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-1.5',
              viewMode === 'parallel'
                ? 'bg-[#35251F] text-[#F6F0E7]'
                : 'text-[#82745F] hover:text-[#35251F]'
            )}
          >
            <Columns className="h-3.5 w-3.5" /> Side-by-Side
          </button>
          <button
            type="button"
            onClick={() => setViewMode('yoruba')}
            className={cn(
              'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-1.5',
              viewMode === 'yoruba'
                ? 'bg-[#35251F] text-[#F6F0E7]'
                : 'text-[#82745F] hover:text-[#35251F]'
            )}
          >
            <AlignLeft className="h-3.5 w-3.5" /> Yorùbá Only
          </button>
          <button
            type="button"
            onClick={() => setViewMode('english')}
            className={cn(
              'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-1.5',
              viewMode === 'english'
                ? 'bg-[#35251F] text-[#F6F0E7]'
                : 'text-[#82745F] hover:text-[#35251F]'
            )}
          >
            English Only
          </button>
        </div>
      </div>

      {/* Story Paragraphs */}
      {viewMode === 'parallel' ? (
        <div className="space-y-4">
          {yorubaParagraphs.map((para, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 rounded-2xl border border-[#E8D9C9] bg-white p-6 shadow-xs"
            >
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#B96549]">
                  Èdè Yorùbá
                </span>
                <p className="text-base font-serif text-[#35251F] leading-relaxed">{para}</p>
              </div>
              <div className="space-y-1.5 md:border-l md:border-[#E8D9C9] md:pl-6">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#82745F]">
                  English Translation
                </span>
                <p className="text-sm sm:text-base text-[#82745F] leading-relaxed">
                  {englishParagraphs[idx] || ''}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#E8D9C9] bg-white p-7 sm:p-10 space-y-5 shadow-xs">
          {(viewMode === 'yoruba' ? yorubaParagraphs : englishParagraphs).map((para, idx) => (
            <p
              key={idx}
              className={cn(
                'leading-relaxed',
                viewMode === 'yoruba'
                  ? 'text-lg font-serif text-[#35251F]'
                  : 'text-base text-[#82745F]'
              )}
            >
              {para}
            </p>
          ))}
        </div>
      )}

      {/* Cultural Explanation */}
      {culturalExplanation && (
        <div className="rounded-2xl border border-[#DCC6AE] bg-[#E8D9C9]/30 p-6 sm:p-8 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B96549]">
            <BookOpen className="h-4 w-4" />
            <span>Cultural Explanation & Nuance</span>
          </div>
          <p className="text-sm sm:text-base text-[#35251F] leading-relaxed">
            {culturalExplanation}
          </p>
        </div>
      )}
    </div>
  );
}
