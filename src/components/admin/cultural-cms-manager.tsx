'use client';

import * as React from 'react';
import { Trash2, Plus, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  createCulturalArticle,
  createDailySession,
  createKnowledgeEntry,
  createProverb,
  createStory,
  deleteContentItem,
  type CulturalTableName,
} from '@/features/admin/content-actions';
import type {
  CulturalArticleItem,
  DailySessionItem,
  KnowledgeEntryItem,
  ProverbIdiomItem,
  StoryItem,
} from '@/features/cultural/baseline';

interface CulturalCmsManagerProps {
  dailySessions: DailySessionItem[];
  stories: StoryItem[];
  proverbs: ProverbIdiomItem[];
  articles: CulturalArticleItem[];
  knowledgeEntries: KnowledgeEntryItem[];
}

type CmsTab = 'daily' | 'stories' | 'proverbs' | 'articles' | 'knowledge';

export function CulturalCmsManager({
  dailySessions,
  stories,
  proverbs,
  articles,
  knowledgeEntries,
}: CulturalCmsManagerProps) {
  const [activeTab, setActiveTab] = React.useState<CmsTab>('daily');
  const [loading, setLoading] = React.useState(false);
  const [feedback, setFeedback] = React.useState<{ type: 'error' | 'success'; text: string } | null>(
    null
  );

  async function handleAction(
    action: (fd: FormData) => Promise<{ error?: string; success?: boolean }>,
    e: React.FormEvent<HTMLFormElement>,
    successMsg: string
  ) {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);
    const formData = new FormData(e.currentTarget);
    const res = await action(formData);
    if (res?.error) {
      setFeedback({ type: 'error', text: res.error });
    } else {
      setFeedback({ type: 'success', text: successMsg });
      e.currentTarget.reset();
    }
    setLoading(false);
  }

  async function handleDelete(table: CulturalTableName, id: string) {
    setFeedback(null);
    const res = await deleteContentItem(table, id);
    if (res?.error) {
      setFeedback({ type: 'error', text: res.error });
    } else {
      setFeedback({ type: 'success', text: 'Entry deleted.' });
    }
  }

  const tabs: Array<{ id: CmsTab; label: string; count: number }> = [
    { id: 'daily', label: 'Daily Sessions', count: dailySessions.length },
    { id: 'stories', label: 'Stories', count: stories.length },
    { id: 'proverbs', label: 'Proverbs & Idioms', count: proverbs.length },
    { id: 'articles', label: 'Explore Yorùbá', count: articles.length },
    { id: 'knowledge', label: 'Knowledge Library', count: knowledgeEntries.length },
  ];

  return (
    <div className="space-y-8">
      {/* Tab Bar */}
      <div className="flex flex-wrap gap-2 border-b border-[#E8D9C9] pb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setActiveTab(tab.id);
              setFeedback(null);
            }}
            className={cn(
              'px-4 py-2 rounded-lg text-xs font-medium border transition-colors',
              activeTab === tab.id
                ? 'bg-[#35251F] text-[#F6F0E7] border-[#35251F]'
                : 'bg-white text-[#35251F] border-[#E8D9C9] hover:bg-[#E8D9C9]/40'
            )}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {feedback && (
        <div
          className={cn(
            'p-3.5 rounded-xl text-xs border',
            feedback.type === 'error'
              ? 'bg-red-50 text-red-800 border-red-200'
              : 'bg-emerald-50 text-emerald-800 border-emerald-200'
          )}
        >
          {feedback.text}
        </div>
      )}

      {/* 1. Daily Sessions */}
      {activeTab === 'daily' && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => handleAction(createDailySession, e, 'Daily session published.')}
            className="rounded-2xl border border-[#E8D9C9] bg-white p-6 space-y-4"
          >
            <h3 className="font-serif font-bold text-lg text-[#35251F]">
              Add Daily Yorùbá Session
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <Input name="title" required placeholder="Session Title (e.g. Gratitude)" />
              <Input name="word_or_phrase" required placeholder="Yorùbá Phrase (e.g. Ẹ ṣeun)" />
              <Input name="english_meaning" required placeholder="English Meaning" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Input name="phonetic_guide" placeholder="Phonetic Guide (optional)" />
              <Input name="tone_pattern" placeholder="Tone Pattern (e.g. Re • Mí)" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Input name="usage_example_yoruba" required placeholder="Usage Example (Yorùbá)" />
              <Input name="usage_example_english" required placeholder="Usage Example (English)" />
            </div>
            <Input name="cultural_note" placeholder="Cultural Note (optional)" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <Input
                name="exercise_question"
                required
                placeholder="Quick Exercise Question"
                className="md:col-span-2"
              />
              <Input
                type="number"
                name="exercise_correct_index"
                min="0"
                defaultValue="0"
                required
                placeholder="Correct Option Index (0-based)"
              />
            </div>
            <textarea
              name="exercise_options"
              rows={3}
              required
              placeholder="Exercise options (one per line)..."
              className="w-full rounded-lg border border-[#E8D9C9] p-3 text-xs text-[#35251F]"
            />
            <Button type="submit" variant="primary" size="sm" disabled={loading} className="gap-1.5">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
              <span>Publish Daily Session</span>
            </Button>
          </form>

          <div className="rounded-2xl border border-[#E8D9C9] bg-white divide-y divide-[#E8D9C9]/60">
            {dailySessions.map((s) => (
              <div key={s.id} className="p-4 flex items-center justify-between gap-4 text-xs">
                <div>
                  <p className="font-serif font-bold text-sm text-[#35251F]">
                    {s.word_or_phrase} — {s.english_meaning}
                  </p>
                  <p className="text-[#82745F]">{s.title}</p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete('daily_sessions', s.id)}
                  className="text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Stories */}
      {activeTab === 'stories' && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => handleAction(createStory, e, 'Story published.')}
            className="rounded-2xl border border-[#E8D9C9] bg-white p-6 space-y-4"
          >
            <h3 className="font-serif font-bold text-lg text-[#35251F]">Add Bilingual Story</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <Input name="title" required placeholder="Story Title" />
              <Input name="slug" required placeholder="url-slug" className="font-mono text-xs" />
              <select
                name="level"
                defaultValue="beginner"
                className="h-10 rounded-lg border border-[#E8D9C9] px-3 text-xs text-[#35251F]"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <Input name="summary" placeholder="Short Summary" />
            <textarea
              name="yoruba_text"
              rows={4}
              required
              placeholder="Yorùbá Story Text (separate paragraphs with blank lines)..."
              className="w-full rounded-lg border border-[#E8D9C9] p-3 text-xs text-[#35251F]"
            />
            <textarea
              name="english_translation"
              rows={4}
              required
              placeholder="English Translation (matching paragraphs)..."
              className="w-full rounded-lg border border-[#E8D9C9] p-3 text-xs text-[#35251F]"
            />
            <Input name="cultural_explanation" placeholder="Cultural Explanation (optional)" />
            <Button type="submit" variant="primary" size="sm" disabled={loading} className="gap-1.5">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
              <span>Publish Story</span>
            </Button>
          </form>

          <div className="rounded-2xl border border-[#E8D9C9] bg-white divide-y divide-[#E8D9C9]/60">
            {stories.map((s) => (
              <div key={s.id} className="p-4 flex items-center justify-between gap-4 text-xs">
                <div>
                  <p className="font-serif font-bold text-sm text-[#35251F]">{s.title}</p>
                  <p className="text-[#82745F]">{s.level}</p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete('stories', s.id)}
                  className="text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Proverbs & Idioms */}
      {activeTab === 'proverbs' && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => handleAction(createProverb, e, 'Proverb/idiom published.')}
            className="rounded-2xl border border-[#E8D9C9] bg-white p-6 space-y-4"
          >
            <h3 className="font-serif font-bold text-lg text-[#35251F]">
              Add Proverb or Idiom
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <select
                name="entry_type"
                defaultValue="proverb"
                className="h-10 rounded-lg border border-[#E8D9C9] px-3 text-xs text-[#35251F]"
              >
                <option value="proverb">Proverb (Òwe)</option>
                <option value="idiom">Idiom (Àkànlò Èdè)</option>
              </select>
              <Input
                name="yoruba_text"
                required
                placeholder="Yorùbá Text"
                className="md:col-span-3"
              />
            </div>
            <Input name="literal_translation" required placeholder="Literal Translation" />
            <Input name="english_meaning" required placeholder="Figurative / English Meaning" />
            <Input name="cultural_usage" placeholder="Cultural Usage Context (optional)" />
            <Button type="submit" variant="primary" size="sm" disabled={loading} className="gap-1.5">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
              <span>Publish Proverb</span>
            </Button>
          </form>

          <div className="rounded-2xl border border-[#E8D9C9] bg-white divide-y divide-[#E8D9C9]/60">
            {proverbs.map((p) => (
              <div key={p.id} className="p-4 flex items-center justify-between gap-4 text-xs">
                <div>
                  <Badge variant="secondary" className="text-[10px] uppercase mb-1">
                    {p.entry_type}
                  </Badge>
                  <p className="font-serif font-bold text-sm text-[#35251F]">{p.yoruba_text}</p>
                  <p className="text-[#82745F]">{p.english_meaning}</p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete('proverbs_idioms', p.id)}
                  className="text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Explore Yorùbá Articles */}
      {activeTab === 'articles' && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => handleAction(createCulturalArticle, e, 'Cultural article published.')}
            className="rounded-2xl border border-[#E8D9C9] bg-white p-6 space-y-4"
          >
            <h3 className="font-serif font-bold text-lg text-[#35251F]">
              Add Explore Yorùbá Article
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <select
                name="category"
                defaultValue="culture"
                className="h-10 rounded-lg border border-[#E8D9C9] px-3 text-xs text-[#35251F]"
              >
                <option value="culture">Culture</option>
                <option value="traditions">Traditions</option>
                <option value="names">Yorùbá Names</option>
                <option value="heritage">Heritage</option>
              </select>
              <Input name="title" required placeholder="Article Title" />
              <Input name="slug" required placeholder="article-slug" className="font-mono text-xs" />
            </div>
            <Input name="summary" required placeholder="Short Summary" />
            <textarea
              name="body"
              rows={5}
              required
              placeholder="Full article body..."
              className="w-full rounded-lg border border-[#E8D9C9] p-3 text-xs text-[#35251F]"
            />
            <Button type="submit" variant="primary" size="sm" disabled={loading} className="gap-1.5">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
              <span>Publish Article</span>
            </Button>
          </form>

          <div className="rounded-2xl border border-[#E8D9C9] bg-white divide-y divide-[#E8D9C9]/60">
            {articles.map((a) => (
              <div key={a.id} className="p-4 flex items-center justify-between gap-4 text-xs">
                <div>
                  <Badge variant="secondary" className="text-[10px] uppercase mb-1">
                    {a.category}
                  </Badge>
                  <p className="font-serif font-bold text-sm text-[#35251F]">{a.title}</p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete('cultural_articles', a.id)}
                  className="text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. Knowledge Library Entries */}
      {activeTab === 'knowledge' && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => handleAction(createKnowledgeEntry, e, 'Knowledge entry published.')}
            className="rounded-2xl border border-[#E8D9C9] bg-white p-6 space-y-4"
          >
            <h3 className="font-serif font-bold text-lg text-[#35251F]">
              Add Knowledge Library Entry
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <Input name="term" required placeholder="Yorùbá Term / Phrase" />
              <Input name="english_translation" required placeholder="English Translation" />
              <select
                name="category"
                defaultValue="vocabulary"
                className="h-10 rounded-lg border border-[#E8D9C9] px-3 text-xs text-[#35251F]"
              >
                <option value="vocabulary">Vocabulary</option>
                <option value="expression">Expression</option>
                <option value="grammar">Grammar</option>
                <option value="naming">Naming</option>
                <option value="etiquette">Etiquette</option>
              </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Input name="part_of_speech" placeholder="Part of Speech (e.g. Noun)" />
              <Input name="tone_breakdown" placeholder="Tone Breakdown (e.g. Re-Mí)" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Input name="example_yoruba" placeholder="Example in Yorùbá (optional)" />
              <Input name="example_english" placeholder="Example in English (optional)" />
            </div>
            <Input name="cultural_note" placeholder="Cultural Note (optional)" />
            <Button type="submit" variant="primary" size="sm" disabled={loading} className="gap-1.5">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
              <span>Publish Library Entry</span>
            </Button>
          </form>

          <div className="rounded-2xl border border-[#E8D9C9] bg-white divide-y divide-[#E8D9C9]/60">
            {knowledgeEntries.map((k) => (
              <div key={k.id} className="p-4 flex items-center justify-between gap-4 text-xs">
                <div>
                  <p className="font-serif font-bold text-sm text-[#35251F]">
                    {k.term} — {k.english_translation}
                  </p>
                  <p className="text-[#82745F]">{k.category}</p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete('knowledge_entries', k.id)}
                  className="text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
