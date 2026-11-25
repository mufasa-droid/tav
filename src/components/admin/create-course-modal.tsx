'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Plus, X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { createCourseDraft } from '@/features/admin/actions';

export function CreateCourseModal() {
  const [open, setOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [title, setTitle] = React.useState('');
  const [slug, setSlug] = React.useState('');
  const router = useRouter();

  function handleTitleChange(value: string) {
    setTitle(value);
    const autoSlug = value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    setSlug(autoSlug);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const res = await createCourseDraft(formData);

    if (res?.error) {
      setError(res.error);
      setLoading(false);
      return;
    }

    setOpen(false);
    setLoading(false);
    setTitle('');
    setSlug('');
    if (res?.courseId) {
      router.push(`/admin/courses/${res.courseId}`);
    } else {
      router.refresh();
    }
  }

  return (
    <>
      <Button onClick={() => setOpen(true)} variant="primary" size="sm" className="gap-1.5">
        <Plus className="h-4 w-4" /> Create Course Draft
      </Button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#35251F]/50 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Create Course Draft"
        >
          <div className="w-full max-w-lg rounded-2xl border border-[#E8D9C9] bg-white p-6 sm:p-8 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-[#E8D9C9] pb-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#B96549]">
                  Course CMS
                </span>
                <h2 className="text-xl font-serif font-bold text-[#35251F]">
                  New Yorùbá Course Draft
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-[#82745F] hover:text-[#35251F] hover:bg-[#F6F0E7]"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 text-xs text-red-800 bg-red-50 border border-red-200 rounded-lg">
                  {error}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#35251F]">Course Title</label>
                <Input
                  name="title"
                  required
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="e.g. Yorùbá Proverbs & Idiomatic Fluency"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#35251F]">URL Slug</label>
                <Input
                  name="slug"
                  required
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="yoruba-proverbs-fluency"
                  className="font-mono text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#35251F]">Difficulty Level</label>
                  <select
                    name="level"
                    defaultValue="beginner"
                    className="w-full h-10 rounded-lg border border-[#E8D9C9] bg-white px-3 text-sm text-[#35251F] focus:outline-none focus:ring-2 focus:ring-[#B96549]"
                  >
                    <option value="beginner">Beginner (Ìbẹ̀rẹ̀)</option>
                    <option value="intermediate">Intermediate (Àárín)</option>
                    <option value="advanced">Advanced (Gíga)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#35251F]">Price (NGN)</label>
                  <Input
                    type="number"
                    name="price_naira"
                    min="0"
                    step="100"
                    defaultValue="25000"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#35251F]">Short Description</label>
                <textarea
                  name="short_description"
                  rows={2}
                  placeholder="Brief summary displayed on the course catalogue card..."
                  className="w-full rounded-lg border border-[#E8D9C9] bg-white p-3 text-sm text-[#35251F] focus:outline-none focus:ring-2 focus:ring-[#B96549]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#E8D9C9]">
                <Button type="button" variant="outline" size="sm" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating...
                    </>
                  ) : (
                    'Create Draft'
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
