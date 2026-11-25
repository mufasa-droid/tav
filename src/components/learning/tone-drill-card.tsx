'use client';

import * as React from 'react';
import { Volume2, VolumeX, Sparkles, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface TonePair {
  word: string;
  tone: 'High' | 'Mid' | 'Low';
  toneName: 'Mí' | 'Re' | 'Dó';
  translation: string;
  frequencyHz: number;
}

const tonePairs: TonePair[] = [
  { word: 'ọwọ́', tone: 'High', toneName: 'Mí', translation: 'Hand', frequencyHz: 392 },
  { word: 'ọwọ', tone: 'Mid', toneName: 'Re', translation: 'Broom', frequencyHz: 294 },
  { word: 'ọ̀wọ̀', tone: 'Low', toneName: 'Dó', translation: 'Respect / Honor', frequencyHz: 220 },
  { word: 'igbá', tone: 'High', toneName: 'Mí', translation: 'Calabash (Gourd)', frequencyHz: 392 },
  { word: 'igba', tone: 'Mid', toneName: 'Re', translation: 'Two hundred (200)', frequencyHz: 294 },
  { word: 'ìgbà', tone: 'Low', toneName: 'Dó', translation: 'Time / Season', frequencyHz: 220 },
];

export function ToneDrillCard() {
  const [activeTone, setActiveTone] = React.useState<'all' | 'High' | 'Mid' | 'Low'>('all');
  const [playingWord, setPlayingWord] = React.useState<string | null>(null);

  // Play audio frequency using browser Web Audio API
  const playToneFrequency = React.useCallback((frequency: number, word: string) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);

      gain.gain.setValueAtTime(0.01, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);

      osc.connect(gain);
      gain.connect(ctx.destination);

      setPlayingWord(word);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);

      setTimeout(() => {
        setPlayingWord(null);
        ctx.close();
      }, 500);
    } catch {
      // AudioContext unavailable or blocked by browser policy
    }
  }, []);

  const filteredPairs =
    activeTone === 'all' ? tonePairs : tonePairs.filter((p) => p.tone === activeTone);

  return (
    <div className="rounded-2xl border border-[#E8D9C9] bg-white p-6 sm:p-8 space-y-6 shadow-[0_2px_12px_rgba(53,37,31,0.03)]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E8D9C9] pb-4">
        <div>
          <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#B96549] block">
            Interactive Tone Register Drill
          </span>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#35251F] mt-0.5">
            Dó, Re, Mí Pitch Practice
          </h3>
        </div>
        <Badge variant="secondary" className="text-xs self-start sm:self-auto gap-1">
          <Sparkles className="h-3 w-3 text-[#B96549]" /> Audio Synthesizer
        </Badge>
      </div>

      {/* The 3 Tonal Registers Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* High Tone (Mí) */}
        <div
          onClick={() => playToneFrequency(392, 'mi-scale')}
          className="cursor-pointer group p-4 rounded-xl border border-[#E8D9C9] bg-[#F6F0E7]/60 hover:border-[#B96549] hover:bg-[#F6F0E7] transition-all"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#B96549] uppercase tracking-wider">
              High Tone (Mí)
            </span>
            <Volume2 className="h-4 w-4 text-[#B96549] opacity-70 group-hover:opacity-100" />
          </div>
          <div className="text-2xl font-serif font-bold text-[#35251F] mt-1">
            á, é, ẹ́, í, ó, ọ́, ú
          </div>
          <p className="text-xs text-[#82745F] mt-2 leading-relaxed">
            Acute accent mark (´) pointing right. Raised, sharp pitch register.
          </p>
        </div>

        {/* Mid Tone (Re) */}
        <div
          onClick={() => playToneFrequency(294, 're-scale')}
          className="cursor-pointer group p-4 rounded-xl border border-[#E8D9C9] bg-[#F6F0E7]/60 hover:border-[#B96549] hover:bg-[#F6F0E7] transition-all"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#82745F] uppercase tracking-wider">
              Mid Tone (Re)
            </span>
            <Volume2 className="h-4 w-4 text-[#82745F] opacity-70 group-hover:opacity-100" />
          </div>
          <div className="text-2xl font-serif font-bold text-[#35251F] mt-1">
            a, e, ẹ, i, o, ọ, u
          </div>
          <p className="text-xs text-[#82745F] mt-2 leading-relaxed">
            Unmarked letter. Normal conversational, baseline vocal pitch.
          </p>
        </div>

        {/* Low Tone (Dó) */}
        <div
          onClick={() => playToneFrequency(220, 'do-scale')}
          className="cursor-pointer group p-4 rounded-xl border border-[#E8D9C9] bg-[#F6F0E7]/60 hover:border-[#B96549] hover:bg-[#F6F0E7] transition-all"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#35251F] uppercase tracking-wider">
              Low Tone (Dó)
            </span>
            <Volume2 className="h-4 w-4 text-[#35251F] opacity-70 group-hover:opacity-100" />
          </div>
          <div className="text-2xl font-serif font-bold text-[#35251F] mt-1">
            à, è, ẹ̀, ì, ò, ọ̀, ù
          </div>
          <p className="text-xs text-[#82745F] mt-2 leading-relaxed">
            Grave accent mark (`) pointing left. Deep, lowered vocal chest pitch.
          </p>
        </div>
      </div>

      {/* Tone Filter Buttons */}
      <div className="flex flex-wrap items-center gap-2 pt-2">
        <span className="text-xs font-semibold text-[#82745F] mr-2">Filter Drill Words:</span>
        {(['all', 'High', 'Mid', 'Low'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setActiveTone(t)}
            className={cn(
              'px-3 py-1 rounded-full text-xs font-medium transition-colors border',
              activeTone === t
                ? 'bg-[#35251F] text-[#F6F0E7] border-[#35251F]'
                : 'bg-white text-[#35251F] border-[#E8D9C9] hover:bg-[#F6F0E7]'
            )}
          >
            {t === 'all' ? 'All Registers' : `${t} Pitch`}
          </button>
        ))}
      </div>

      {/* Minimal Pairs Word Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {filteredPairs.map((pair) => {
          const isPlaying = playingWord === pair.word;
          return (
            <div
              key={pair.word}
              onClick={() => playToneFrequency(pair.frequencyHz, pair.word)}
              className={cn(
                'cursor-pointer p-4 rounded-xl border transition-all flex items-center justify-between',
                isPlaying
                  ? 'border-[#B96549] bg-[#B96549]/10 shadow-sm ring-1 ring-[#B96549]'
                  : 'border-[#E8D9C9] bg-white hover:border-[#B96549]/50 hover:bg-[#F6F0E7]/40'
              )}
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-serif font-bold text-[#35251F]">
                    {pair.word}
                  </span>
                  <span className="text-[10px] uppercase font-semibold text-[#B96549] bg-[#E8D9C9]/60 px-1.5 py-0.5 rounded">
                    {pair.toneName}
                  </span>
                </div>
                <p className="text-xs text-[#82745F] mt-0.5">
                  Meaning: <span className="font-medium text-[#35251F]">{pair.translation}</span>
                </p>
              </div>

              <div
                className={cn(
                  'h-8 w-8 rounded-full flex items-center justify-center transition-colors',
                  isPlaying ? 'bg-[#B96549] text-white' : 'bg-[#E8D9C9]/50 text-[#82745F]'
                )}
              >
                <Volume2 className="h-4 w-4" />
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-[11px] text-[#82745F] text-center pt-1">
        Tip: Click any tone register or word card above to play its relative pitch frequency in your browser.
      </p>
    </div>
  );
}
