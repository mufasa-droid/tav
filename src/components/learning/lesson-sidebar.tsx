'use client';

import * as React from 'react';
import Link from 'next/link';
import { PlayCircle, CheckCircle2, Lock, ChevronDown, ChevronRight, BookOpen } from 'lucide-react';
import { formatDuration } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface LessonItem {
  id: string;
  title: string;
  duration_seconds?: number | null;
  lesson_type?: string;
  is_preview?: boolean;
  isCompleted?: boolean;
}

interface ModuleItem {
  id: string;
  title: string;
  sort_order: number;
  lessons: LessonItem[];
}

interface LessonSidebarProps {
  courseId: string;
  courseTitle: string;
  currentLessonId: string;
  modules: ModuleItem[];
  progressPercentage: number;
  completedLessons: number;
  totalLessons: number;
}

export function LessonSidebar({
  courseId,
  courseTitle,
  currentLessonId,
  modules,
  progressPercentage,
  completedLessons,
  totalLessons,
}: LessonSidebarProps) {
  // Keep all modules expanded by default
  const [collapsedModules, setCollapsedModules] = React.useState<Record<string, boolean>>({});

  function toggleModule(modId: string) {
    setCollapsedModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  }

  return (
    <aside className="w-full h-full bg-white border-l border-[#E8D9C9] flex flex-col justify-between">
      {/* Top Header & Course Progress */}
      <div className="p-5 sm:p-6 border-b border-[#E8D9C9] space-y-4 bg-[#F6F0E7]/40">
        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#B96549]">
            Course Curriculum
          </span>
          <h3 className="text-base sm:text-lg font-serif font-bold text-[#35251F] line-clamp-2 mt-0.5">
            {courseTitle}
          </h3>
        </div>

        {/* Progress Tracker */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#82745F] font-medium">Your Progress</span>
            <span className="font-bold text-[#35251F] font-mono">{progressPercentage}%</span>
          </div>

          <div className="w-full h-2 rounded-full bg-[#E8D9C9] overflow-hidden">
            <div
              className="h-full bg-[#B96549] rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          <div className="text-[11px] text-[#82745F] flex items-center justify-between">
            <span>
              {completedLessons} of {totalLessons} lessons completed
            </span>
            <span className="text-[#B96549] font-medium">Lifetime Access</span>
          </div>
        </div>
      </div>

      {/* Modules & Lessons Accordion List */}
      <div className="flex-1 overflow-y-auto divide-y divide-[#E8D9C9]/60">
        {modules.map((mod, modIdx) => {
          const isCollapsed = collapsedModules[mod.id];
          const moduleLessons = mod.lessons || [];
          const modCompleted = moduleLessons.filter((l) => l.isCompleted).length;

          return (
            <div key={mod.id} className="bg-white">
              {/* Module Header Toggle */}
              <button
                type="button"
                onClick={() => toggleModule(mod.id)}
                className="w-full p-4 flex items-start justify-between text-left hover:bg-[#F6F0E7]/50 transition-colors"
                aria-expanded={!isCollapsed}
              >
                <div className="space-y-0.5 pr-2">
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-[#82745F] block">
                    Module {mod.sort_order || modIdx + 1}
                  </span>
                  <h4 className="text-xs font-serif font-bold text-[#35251F]">
                    {mod.title}
                  </h4>
                  <span className="text-[10px] text-[#82745F] block">
                    {modCompleted}/{moduleLessons.length} completed
                  </span>
                </div>
                <div className="text-[#82745F] shrink-0 pt-1">
                  {isCollapsed ? (
                    <ChevronRight className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </div>
              </button>

              {/* Lesson Items */}
              {!isCollapsed && (
                <div className="divide-y divide-[#E8D9C9]/40 bg-[#F6F0E7]/20">
                  {moduleLessons.map((lesson) => {
                    const isActive = lesson.id === currentLessonId;

                    return (
                      <Link
                        key={lesson.id}
                        href={`/learn/${courseId}?lessonId=${lesson.id}`}
                        className={cn(
                          'px-4 py-3 flex items-center justify-between gap-3 text-xs transition-colors',
                          isActive
                            ? 'bg-[#E8D9C9]/70 text-[#35251F] font-semibold border-l-4 border-l-[#B96549]'
                            : 'text-[#35251F] hover:bg-[#F6F0E7]/60'
                        )}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {lesson.isCompleted ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                          ) : isActive ? (
                            <PlayCircle className="h-4 w-4 text-[#B96549] shrink-0" />
                          ) : (
                            <div className="h-4 w-4 rounded-full border border-[#DCC6AE] shrink-0 flex items-center justify-center">
                              <div className="h-1.5 w-1.5 rounded-full bg-[#DCC6AE]" />
                            </div>
                          )}
                          <span className="truncate">{lesson.title}</span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {lesson.is_preview && (
                            <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-[#B96549]/10 text-[#B96549] font-semibold">
                              Preview
                            </span>
                          )}
                          {lesson.duration_seconds && (
                            <span className="text-[11px] text-[#82745F] font-mono">
                              {formatDuration(lesson.duration_seconds)}
                            </span>
                          )}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
