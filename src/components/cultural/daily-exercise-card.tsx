'use client';

import * as React from 'react';
import { Volume2, CheckCircle2, XCircle, Sparkles, BookOpen } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { DailySessionItem } from '@/features/cultural/baseline';

interface DailyExerciseCardProps {
  session: DailySessionItem;
  isFeatured?: boolean;
}

export function DailyExerciseCard({ session, isFeatured = false }: DailyExerciseCardProps) {
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null);
  const [showPronunciationCue, setShowPronunciationCue] = React.useState(false);

  const hasAnswered = selectedIndex !== null;
  const isCorrect = selectedIndex === session.exercise_correct_index;

  function playToneCue() {
    setShowPronunciationCue(true);
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [294, 392, 220]; // Re - Mí - Dó cadence
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const start = ctx.currentTime + idx * 0.22;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.01, start);
        gain.gain.exponentialRampToValueAtTime(0.22, start + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.21);
      });
      setTimeout(() => ctx.close(), 900);
    } catch {
      // AudioContext blocked or unavailable
    }
  }

  return (
    <article
      className={cn(
        'rounded-2xl border bg-white overflow-hidden shadow-[0_2px_12px_rgba(53,37,31,0.04)]',
        isFeatured ? 'border-[#B96549]/40' : 'border-[#E8D9C9]'
      )}
    >
      {/* Top Banner */}
      <div
        className={cn(
          'p-6 sm:p-8 border-b border-[#E8D9C9]',
          isFeatured ? 'bg-[#35251F] text-[#F6F0E7]' : 'bg-[#F6F0E7]/60 text-[#35251F]'
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Badge
              variant={isFeatured ? 'terracotta' : 'secondary'}
              className="text-[10px] uppercase tracking-wider"
            >
              {isFeatured ? 'Today’s Session' : session.publish_date}
            </Badge>
            <span
              className={cn(
                'text-xs font-medium',
                isFeatured ? 'text-[#DCC6AE]' : 'text-[#82745F]'
              )}
            >
              {session.title}
            </span>
          </div>

          <Button
            type="button"
            onClick={playToneCue}
            variant={isFeatured ? 'secondary' : 'outline'}
            size="sm"
            className="gap-1.5 text-xs h-8"
          >
            <Volume2 className="h-3.5 w-3.5 text-[#B96549]" />
            <span>Tone Cadence</span>
          </Button>
        </div>

        <h2
          className={cn(
            'text-3xl sm:text-4xl font-serif font-bold',
            isFeatured ? 'text-[#F6F0E7]' : 'text-[#35251F]'
          )}
        >
          {session.word_or_phrase}
        </h2>

        <p
          className={cn(
            'text-base sm:text-lg font-medium mt-2',
            isFeatured ? 'text-[#DCC6AE]' : 'text-[#B96549]'
          )}
        >
          {session.english_meaning}
        </p>

        {(session.phonetic_guide || session.tone_pattern) && (
          <div
            className={cn(
              'flex flex-wrap items-center gap-3 text-xs mt-3 pt-3 border-t',
              isFeatured
                ? 'border-[#F6F0E7]/15 text-[#DCC6AE]'
                : 'border-[#E8D9C9] text-[#82745F]'
            )}
          >
            {session.phonetic_guide && (
              <span>
                Pronunciation: <strong className="font-mono">/{session.phonetic_guide}/</strong>
              </span>
            )}
            {session.tone_pattern && (
              <span>
                Tones: <strong>{session.tone_pattern}</strong>
              </span>
            )}
            {showPronunciationCue && (
              <span className="inline-flex items-center gap-1 text-[#B96549] font-semibold">
                <Sparkles className="h-3 w-3" /> Follow the Dó-Re-Mí pitch contour
              </span>
            )}
          </div>
        )}
      </div>

      {/* Body: Example, Cultural Note & Quick Exercise */}
      <div className="p-6 sm:p-8 space-y-6">
        {/* Usage Example */}
        <div className="rounded-xl bg-[#F6F0E7]/70 border border-[#E8D9C9] p-4 space-y-1.5">
          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#B96549] block">
            In Context
          </span>
          <p className="text-base font-serif font-bold text-[#35251F]">
            &ldquo;{session.usage_example_yoruba}&rdquo;
          </p>
          <p className="text-xs sm:text-sm text-[#82745F]">{session.usage_example_english}</p>
        </div>

        {/* Cultural Note */}
        {session.cultural_note && (
          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#82745F] leading-relaxed">
            <BookOpen className="h-4 w-4 text-[#B96549] shrink-0 mt-0.5" />
            <p>{session.cultural_note}</p>
          </div>
        )}

        {/* Quick Exercise */}
        <div className="pt-4 border-t border-[#E8D9C9] space-y-3">
          <span className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#35251F] block">
            Quick Check Exercise
          </span>
          <p className="text-sm font-medium text-[#35251F]">{session.exercise_question}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {session.exercise_options.map((option, idx) => {
              const isChosen = selectedIndex === idx;
              const isRightOption = idx === session.exercise_correct_index;

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={cn(
                    'p-3 rounded-xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between gap-2',
                    !hasAnswered &&
                      'border-[#E8D9C9] bg-white hover:border-[#B96549] hover:bg-[#F6F0E7]/40 text-[#35251F]',
                    hasAnswered &&
                      isRightOption &&
                      'border-emerald-600 bg-emerald-50 text-emerald-900 font-semibold',
                    hasAnswered &&
                      isChosen &&
                      !isRightOption &&
                      'border-red-500 bg-red-50 text-red-900',
                    hasAnswered &&
                      !isChosen &&
                      !isRightOption &&
                      'border-[#E8D9C9] bg-white/60 text-[#82745F]'
                  )}
                >
                  <span>{option}</span>
                  {hasAnswered && isRightOption && (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  )}
                  {hasAnswered && isChosen && !isRightOption && (
                    <XCircle className="h-4 w-4 text-red-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {hasAnswered && (
            <p
              className={cn(
                'text-xs font-medium pt-1',
                isCorrect ? 'text-emerald-700' : 'text-[#B96549]'
              )}
            >
              {isCorrect
                ? 'Ó dára! Correct — keep practicing your tone marks.'
                : `Not quite. The correct answer is "${session.exercise_options[session.exercise_correct_index]}".`}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
