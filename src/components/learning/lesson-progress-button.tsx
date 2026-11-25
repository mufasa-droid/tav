'use client';

import * as React from 'react';
import { CheckCircle2, Circle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { updateLessonProgress } from '@/features/learning/actions';

interface LessonProgressButtonProps {
  lessonId: string;
  initialCompleted?: boolean;
}

export function LessonProgressButton({ lessonId, initialCompleted = false }: LessonProgressButtonProps) {
  const [completed, setCompleted] = React.useState(initialCompleted);
  const [loading, setLoading] = React.useState(false);

  // Sync state if initialCompleted changes from server props
  React.useEffect(() => {
    setCompleted(initialCompleted);
  }, [initialCompleted]);

  async function handleToggle() {
    const nextStatus = completed ? 'in_progress' : 'completed';
    setLoading(true);
    // Optimistic toggle
    setCompleted(!completed);

    try {
      const res = await updateLessonProgress(lessonId, nextStatus);
      if (res?.error) {
        // Rollback on error
        setCompleted(completed);
      }
    } catch {
      setCompleted(completed);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button
      onClick={handleToggle}
      disabled={loading}
      variant={completed ? 'secondary' : 'outline'}
      size="sm"
      className="text-xs gap-1.5 transition-all border-[#E8D9C9]"
    >
      {loading ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin text-[#B96549]" />
      ) : completed ? (
        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
      ) : (
        <Circle className="h-3.5 w-3.5 text-[#82745F]" />
      )}
      <span>{completed ? 'Completed' : 'Mark as Completed'}</span>
    </Button>
  );
}
