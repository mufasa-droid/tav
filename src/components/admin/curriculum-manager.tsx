'use client';

import * as React from 'react';
import { Plus, Trash2, Loader2, Save, PlayCircle, FolderPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  updateCourse,
  createModule,
  deleteModule,
  createLesson,
  deleteLesson,
} from '@/features/admin/actions';
import { formatDuration } from '@/lib/utils';
import type { CourseWithDetails } from '@/types';

interface CurriculumManagerProps {
  course: CourseWithDetails;
}

export function CurriculumManager({ course }: CurriculumManagerProps) {
  const [savingCourse, setSavingCourse] = React.useState(false);
  const [addingModule, setAddingModule] = React.useState(false);
  const [addingLessonModuleId, setAddingLessonModuleId] = React.useState<string | null>(null);
  const [feedback, setFeedback] = React.useState<{ type: 'error' | 'success'; text: string } | null>(
    null
  );

  async function handleUpdateCourse(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSavingCourse(true);
    setFeedback(null);

    const formData = new FormData(e.currentTarget);
    const res = await updateCourse(course.id, formData);

    if (res?.error) {
      setFeedback({ type: 'error', text: res.error });
    } else {
      setFeedback({ type: 'success', text: 'Course details saved.' });
    }
    setSavingCourse(false);
  }

  async function handleAddModule(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAddingModule(true);
    setFeedback(null);

    const formData = new FormData(e.currentTarget);
    formData.set('course_id', course.id);
    const res = await createModule(formData);

    if (res?.error) {
      setFeedback({ type: 'error', text: res.error });
    } else {
      setFeedback({ type: 'success', text: 'Module added to curriculum.' });
      e.currentTarget.reset();
    }
    setAddingModule(false);
  }

  async function handleDeleteModule(moduleId: string) {
    setFeedback(null);
    const res = await deleteModule(moduleId, course.id);
    if (res?.error) {
      setFeedback({ type: 'error', text: res.error });
    } else {
      setFeedback({ type: 'success', text: 'Module removed.' });
    }
  }

  async function handleAddLesson(moduleId: string, e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAddingLessonModuleId(moduleId);
    setFeedback(null);

    const formData = new FormData(e.currentTarget);
    formData.set('module_id', moduleId);
    const res = await createLesson(course.id, formData);

    if (res?.error) {
      setFeedback({ type: 'error', text: res.error });
    } else {
      setFeedback({ type: 'success', text: 'Lesson added to module.' });
      e.currentTarget.reset();
    }
    setAddingLessonModuleId(null);
  }

  async function handleDeleteLesson(lessonId: string) {
    setFeedback(null);
    const res = await deleteLesson(lessonId, course.id);
    if (res?.error) {
      setFeedback({ type: 'error', text: res.error });
    } else {
      setFeedback({ type: 'success', text: 'Lesson removed.' });
    }
  }

  const modules = course.modules || [];

  return (
    <div className="space-y-10">
      {feedback && (
        <div
          className={`p-4 rounded-xl text-xs border ${
            feedback.type === 'error'
              ? 'bg-red-50 text-red-800 border-red-200'
              : 'bg-emerald-50 text-emerald-800 border-emerald-200'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* 1. Course Metadata Form */}
      <form
        onSubmit={handleUpdateCourse}
        className="rounded-2xl border border-[#E8D9C9] bg-white p-6 sm:p-8 space-y-5 shadow-xs"
      >
        <div className="border-b border-[#E8D9C9] pb-4">
          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#B96549]">
            Course Settings
          </span>
          <h2 className="text-xl font-serif font-bold text-[#35251F]">
            Course Details & Pricing
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#35251F]">Course Title</label>
            <Input name="title" defaultValue={course.title} required />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#35251F]">URL Slug</label>
            <Input name="slug" defaultValue={course.slug} required className="font-mono text-xs" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#35251F]">Level</label>
            <select
              name="level"
              defaultValue={course.level}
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
              defaultValue={Math.round(course.price_amount / 100)}
              required
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#35251F]">Short Description</label>
          <Input
            name="short_description"
            defaultValue={course.short_description || ''}
            placeholder="Catalogue card summary..."
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#35251F]">Full Course Overview</label>
          <textarea
            name="description"
            rows={4}
            defaultValue={course.description || ''}
            className="w-full rounded-lg border border-[#E8D9C9] bg-white p-3 text-sm text-[#35251F] focus:outline-none focus:ring-2 focus:ring-[#B96549]"
          />
        </div>

        <div className="flex justify-end pt-2">
          <Button type="submit" variant="primary" size="sm" disabled={savingCourse} className="gap-2">
            {savingCourse ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            <span>Save Course Details</span>
          </Button>
        </div>
      </form>

      {/* 2. Modules & Lessons Builder */}
      <div className="space-y-6">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#B96549]">
            Curriculum Builder
          </span>
          <h2 className="text-2xl font-serif font-bold text-[#35251F]">
            Modules & Recorded Lessons
          </h2>
        </div>

        {/* Add New Module Form */}
        <form
          onSubmit={handleAddModule}
          className="rounded-xl border border-[#E8D9C9] bg-[#F6F0E7]/60 p-5 space-y-3"
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-[#35251F]">
            <FolderPlus className="h-4 w-4 text-[#B96549]" />
            <span>Add New Module</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <div className="md:col-span-5 space-y-1">
              <label className="text-[11px] font-medium text-[#82745F]">Module Title</label>
              <Input name="title" required placeholder="e.g. Module 3: Numbers & Counting" />
            </div>
            <div className="md:col-span-4 space-y-1">
              <label className="text-[11px] font-medium text-[#82745F]">Description</label>
              <Input name="description" placeholder="Optional module summary..." />
            </div>
            <div className="md:col-span-1 space-y-1">
              <label className="text-[11px] font-medium text-[#82745F]">Order</label>
              <Input
                type="number"
                name="sort_order"
                defaultValue={modules.length + 1}
                min="1"
                required
              />
            </div>
            <div className="md:col-span-2">
              <Button type="submit" variant="primary" size="default" disabled={addingModule} className="w-full h-10 gap-1">
                {addingModule ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                <span>Add</span>
              </Button>
            </div>
          </div>
        </form>

        {/* Existing Modules List */}
        <div className="space-y-5">
          {modules.map((mod) => (
            <div
              key={mod.id}
              className="rounded-2xl border border-[#E8D9C9] bg-white overflow-hidden shadow-xs"
            >
              <div className="bg-[#EFE8DE] px-6 py-4 border-b border-[#E8D9C9] flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-[#82745F]">
                    Module {mod.sort_order}
                  </span>
                  <h3 className="font-serif font-bold text-base text-[#35251F]">{mod.title}</h3>
                  {mod.description && (
                    <p className="text-xs text-[#82745F] mt-0.5">{mod.description}</p>
                  )}
                </div>
                <Button
                  type="button"
                  onClick={() => handleDeleteModule(mod.id)}
                  variant="ghost"
                  size="sm"
                  className="text-red-700 hover:bg-red-50 text-xs gap-1 shrink-0"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete Module
                </Button>
              </div>

              {/* Lessons inside Module */}
              <div className="divide-y divide-[#E8D9C9]/50">
                {(mod.lessons || []).map((les) => (
                  <div
                    key={les.id}
                    className="px-6 py-3.5 flex items-center justify-between gap-4 text-xs"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <PlayCircle className="h-4 w-4 text-[#B96549] shrink-0" />
                      <div className="min-w-0">
                        <span className="font-medium text-[#35251F] block truncate">
                          {les.sort_order}. {les.title}
                        </span>
                        <span className="text-[11px] text-[#82745F] capitalize">
                          {les.lesson_type}
                          {les.duration_seconds ? ` • ${formatDuration(les.duration_seconds)}` : ''}
                        </span>
                      </div>
                      {les.is_preview && (
                        <Badge variant="terracotta" className="text-[10px] py-0 px-2">
                          Preview
                        </Badge>
                      )}
                    </div>

                    <Button
                      type="button"
                      onClick={() => handleDeleteLesson(les.id)}
                      variant="ghost"
                      size="sm"
                      className="text-[#82745F] hover:text-red-700 h-7 px-2"
                      aria-label={`Delete ${les.title}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                ))}
              </div>

              {/* Inline Add Lesson Form */}
              <form
                onSubmit={(e) => handleAddLesson(mod.id, e)}
                className="p-4 bg-[#F6F0E7]/30 border-t border-[#E8D9C9]/60 grid grid-cols-1 md:grid-cols-12 gap-2.5 items-end"
              >
                <div className="md:col-span-5 space-y-1">
                  <label className="text-[10px] font-semibold uppercase text-[#82745F]">
                    New Lesson Title
                  </label>
                  <Input
                    name="title"
                    required
                    placeholder="e.g. Counting 1 to 20 in Yorùbá"
                    className="h-9 text-xs"
                  />
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-[10px] font-semibold uppercase text-[#82745F]">Type</label>
                  <select
                    name="lesson_type"
                    defaultValue="video"
                    className="w-full h-9 rounded-lg border border-[#E8D9C9] bg-white px-2 text-xs text-[#35251F]"
                  >
                    <option value="video">Video</option>
                    <option value="audio">Audio</option>
                    <option value="text">Text</option>
                  </select>
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-[10px] font-semibold uppercase text-[#82745F]">
                    Duration (sec)
                  </label>
                  <Input
                    type="number"
                    name="duration_seconds"
                    placeholder="420"
                    min="0"
                    className="h-9 text-xs"
                  />
                </div>
                <div className="md:col-span-1 flex items-center gap-1.5 h-9">
                  <input
                    type="checkbox"
                    id={`preview-${mod.id}`}
                    name="is_preview"
                    value="true"
                    className="rounded border-[#E8D9C9]"
                  />
                  <label htmlFor={`preview-${mod.id}`} className="text-[11px] text-[#35251F]">
                    Preview
                  </label>
                </div>
                <input
                  type="hidden"
                  name="sort_order"
                  value={(mod.lessons?.length || 0) + 1}
                />
                <div className="md:col-span-2">
                  <Button
                    type="submit"
                    variant="outline"
                    size="sm"
                    disabled={addingLessonModuleId === mod.id}
                    className="w-full h-9 text-xs gap-1 border-[#E8D9C9] bg-white"
                  >
                    {addingLessonModuleId === mod.id ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                    <span>Add Lesson</span>
                  </Button>
                </div>
              </form>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
