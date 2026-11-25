'use client';

import * as React from 'react';
import { Loader2 } from 'lucide-react';
import { setCourseStatus } from '@/features/admin/actions';

interface CourseStatusToggleProps {
  courseId: string;
  currentStatus: 'draft' | 'published' | 'archived';
}

export function CourseStatusToggle({ courseId, currentStatus }: CourseStatusToggleProps) {
  const [status, setStatus] = React.useState(currentStatus);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const nextStatus = e.target.value as 'draft' | 'published' | 'archived';
    const previous = status;
    setStatus(nextStatus);
    setLoading(true);
    setError(null);

    const res = await setCourseStatus(courseId, nextStatus);
    if (res?.error) {
      setStatus(previous);
      setError(res.error);
    }
    setLoading(false);
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <div className="flex items-center gap-2">
        {loading && <Loader2 className="h-3.5 w-3.5 animate-spin text-[#B96549]" />}
        <select
          value={status}
          onChange={handleChange}
          disabled={loading}
          aria-label="Course publication status"
          className="h-8 rounded-lg border border-[#E8D9C9] bg-[#F6F0E7]/60 px-2.5 text-xs font-medium text-[#35251F] focus:outline-none focus:ring-2 focus:ring-[#B96549]"
        >
          <option value="draft">Draft</option>
          <option value="published">Published</option>
          <option value="archived">Archived</option>
        </select>
      </div>
      {error && <span className="text-[10px] text-red-700">{error}</span>}
    </div>
  );
}
