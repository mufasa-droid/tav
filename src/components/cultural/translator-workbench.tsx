'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ArrowLeftRight,
  Copy,
  Check,
  Loader2,
  Sparkles,
  BookOpen,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { translateText, type TranslationResult } from '@/features/translator/actions';

const YORUBA_CHARS = [
  'ẹ',
  'Ẹ',
  'ọ',
  'Ọ',
  'ṣ',
  'Ṣ',
  'á',
  'à',
  'é',
  'è',
  'í',
  'ì',
  'ó',
  'ò',
  'ú',
  'ù',
];

const EXAMPLE_PROMPTS = [
  { label: 'Thank you (polite)', text: 'Thank you (polite)', sourceLang: 'en' as const },
  { label: 'Welcome', text: 'Welcome', sourceLang: 'en' as const },
  {
    label: 'Good morning, how is the family?',
    text: 'Good morning, how is the family?',
    sourceLang: 'en' as const,
  },
  { label: 'Sùúrù ni baba ìwà.', text: 'Sùúrù ni baba ìwà.', sourceLang: 'yo' as const },
];

export function TranslatorWorkbench() {
  const [sourceLang, setSourceLang] = React.useState<'en' | 'yo'>('en');
  const [text, setText] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const [result, setResult] = React.useState<TranslationResult | null>(null);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  const targetLang: 'en' | 'yo' = sourceLang === 'en' ? 'yo' : 'en';

  function handleSwap() {
    setSourceLang(targetLang);
    if (result?.translatedText) {
      setText(result.translatedText);
      setResult(null);
    }
  }

  function insertChar(char: string) {
    const el = textareaRef.current;
    if (!el) {
      setText((prev) => prev + char);
      return;
    }
    const start = el.selectionStart ?? text.length;
    const end = el.selectionEnd ?? text.length;
    const next = text.slice(0, start) + char + text.slice(end);
    setText(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + char.length, start + char.length);
    });
  }

  async function runTranslation(inputText = text, srcLang = sourceLang) {
    const trimmed = inputText.trim();
    if (!trimmed) return;
    setLoading(true);
    setCopied(false);

    const tgtLang: 'en' | 'yo' = srcLang === 'en' ? 'yo' : 'en';
    const res = await translateText({
      text: trimmed,
      sourceLang: srcLang,
      targetLang: tgtLang,
    });
    setResult(res);
    setLoading(false);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    runTranslation();
  }

  function handleCopy() {
    if (!result?.translatedText) return;
    navigator.clipboard.writeText(result.translatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="space-y-8">
      {/* Quick Example Chips */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-[#82745F] mr-1">Try an example:</span>
        {EXAMPLE_PROMPTS.map((ex) => (
          <button
            key={ex.label}
            type="button"
            onClick={() => {
              setSourceLang(ex.sourceLang);
              setText(ex.text);
              runTranslation(ex.text, ex.sourceLang);
            }}
            className="px-3 py-1.5 rounded-full text-xs border border-[#E8D9C9] bg-white hover:border-[#B96549] hover:text-[#B96549] transition-colors"
          >
            {ex.label}
          </button>
        ))}
      </div>

      {/* Main Translator Card */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#E8D9C9] bg-white shadow-[0_4px_24px_rgba(53,37,31,0.05)] overflow-hidden"
      >
        {/* Language Direction Bar */}
        <div className="px-6 py-4 bg-[#F6F0E7]/70 border-b border-[#E8D9C9] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm font-serif font-bold text-[#35251F]">
            <span>{sourceLang === 'en' ? 'English' : 'Èdè Yorùbá'}</span>
            <button
              type="button"
              onClick={handleSwap}
              className="p-2 rounded-lg border border-[#E8D9C9] bg-white hover:border-[#B96549] hover:text-[#B96549] transition-colors"
              aria-label="Swap source and target languages"
              title="Swap languages"
            >
              <ArrowLeftRight className="h-4 w-4" />
            </button>
            <span className="text-[#B96549]">
              {targetLang === 'yo' ? 'Èdè Yorùbá' : 'English'}
            </span>
          </div>

          <span className="text-[11px] text-[#82745F] hidden sm:inline">
            Tone-aware hybrid translator
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#E8D9C9]">
          {/* Source Input Column */}
          <div className="p-6 space-y-4">
            <textarea
              ref={textareaRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={6}
              maxLength={1000}
              placeholder={
                sourceLang === 'en'
                  ? 'Type an English word, greeting, or sentence...'
                  : 'Kọ ọ̀rọ̀ Yorùbá síbí (Type Yorùbá text here)...'
              }
              className="w-full resize-none border-0 bg-transparent text-base sm:text-lg text-[#35251F] placeholder:text-[#82745F]/60 focus:outline-none"
            />

            {/* Yorùbá Diacritic Bar */}
            <div className="pt-3 border-t border-[#E8D9C9]/60 space-y-2">
              <span className="text-[10px] uppercase tracking-wider font-semibold text-[#82745F] block">
                Quick-Insert Yorùbá Diacritics
              </span>
              <div className="flex flex-wrap gap-1.5">
                {YORUBA_CHARS.map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => insertChar(ch)}
                    className="h-7 w-7 rounded-md border border-[#E8D9C9] bg-[#F6F0E7]/60 hover:bg-[#E8D9C9] text-xs font-serif font-bold text-[#35251F] transition-colors"
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-[11px] text-[#82745F] font-mono">
                {text.length} / 1000
              </span>
              <Button
                type="submit"
                variant="primary"
                size="default"
                disabled={loading || !text.trim()}
                className="gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Translating...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" /> Translate
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Translation Output Column */}
          <div className="p-6 bg-[#F6F0E7]/30 flex flex-col justify-between space-y-4 min-h-[260px]">
            {result ? (
              <>
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <Badge
                      variant={result.source === 'verified_library' ? 'default' : 'secondary'}
                      className="text-[10px] uppercase tracking-wider gap-1"
                    >
                      {result.source === 'verified_library' ? (
                        <>
                          <ShieldCheck className="h-3 w-3" /> Verified TAV Library
                        </>
                      ) : result.source === 'gemini' ? (
                        <>
                          <Sparkles className="h-3 w-3 text-[#B96549]" /> Gemini AI (Tone-Aware)
                        </>
                      ) : (
                        'Knowledge Library Assist'
                      )}
                    </Badge>

                    {result.translatedText && (
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1 text-xs text-[#82745F] hover:text-[#35251F]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" /> Copy
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  {result.error && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800">
                      {result.error}
                    </div>
                  )}

                  {result.notice && (
                    <div className="p-3 rounded-xl bg-[#E8D9C9]/40 border border-[#DCC6AE] text-xs text-[#35251F]">
                      {result.notice}
                    </div>
                  )}

                  {result.translatedText && (
                    <p className="text-2xl sm:text-3xl font-serif font-bold text-[#35251F] leading-snug">
                      {result.translatedText}
                    </p>
                  )}

                  {(result.phoneticGuide || result.tonePattern) && (
                    <div className="text-xs text-[#82745F] space-y-1 pt-2 border-t border-[#E8D9C9]">
                      {result.phoneticGuide && (
                        <p>
                          Pronunciation:{' '}
                          <strong className="font-mono text-[#35251F]">
                            /{result.phoneticGuide}/
                          </strong>
                        </p>
                      )}
                      {result.tonePattern && (
                        <p>
                          Tone Pattern:{' '}
                          <strong className="text-[#35251F]">{result.tonePattern}</strong>
                        </p>
                      )}
                    </div>
                  )}

                  {result.literalMeaning && (
                    <p className="text-xs text-[#82745F]">
                      <strong className="text-[#35251F]">Literal sense:</strong>{' '}
                      {result.literalMeaning}
                    </p>
                  )}

                  {result.culturalNote && (
                    <div className="rounded-xl bg-white border border-[#E8D9C9] p-3.5 flex items-start gap-2.5 text-xs text-[#82745F]">
                      <BookOpen className="h-4 w-4 text-[#B96549] shrink-0 mt-0.5" />
                      <span>{result.culturalNote}</span>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center text-xs text-[#82745F] space-y-2 py-8">
                <Sparkles className="h-6 w-6 text-[#B96549]/60" />
                <p>
                  Your translation, tonal orthography, and cultural context will appear here.
                </p>
              </div>
            )}
          </div>
        </div>
      </form>

      {/* Related Knowledge Library Matches */}
      {result?.relatedTerms && result.relatedTerms.length > 0 && (
        <div className="rounded-2xl border border-[#E8D9C9] bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-serif font-bold text-[#35251F]">
              Related Verified Entries in Knowledge Library
            </h2>
            <Link
              href="/library"
              className="text-xs font-medium text-[#B96549] hover:underline inline-flex items-center gap-1"
            >
              Open Library <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {result.relatedTerms.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-[#F6F0E7]/60 border border-[#E8D9C9] text-xs"
              >
                <p className="font-serif font-bold text-sm text-[#35251F]">{item.term}</p>
                <p className="text-[#B96549] font-medium">{item.english_translation}</p>
                {item.tone_breakdown && (
                  <p className="text-[#82745F] font-mono mt-1">{item.tone_breakdown}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
