'use client';

import * as React from 'react';
import { ShieldCheck, ShieldOff, Loader2, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { grantManualEnrolment, revokeEnrolment } from '@/features/admin/actions';
import type { AdminEnrolmentItem, AdminStudentItem } from '@/features/admin/queries';
import type { CourseWithDetails } from '@/types';

interface EnrolmentManagerProps {
  enrolments: AdminEnrolmentItem[];
  students: AdminStudentItem[];
  courses: CourseWithDetails[];
}

export function EnrolmentManager({ enrolments, students, courses }: EnrolmentManagerProps) {
  const [loading, setLoading] = React.useState(false);
  const [revokingId, setRevokingId] = React.useState<string | null>(null);
  const [feedback, setFeedback] = React.useState<{ type: 'error' | 'success'; text: string } | null>(
    null
  );

  async function handleGrant(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);

    const formData = new FormData(e.currentTarget);
    const res = await grantManualEnrolment(formData);

    if (res?.error) {
      setFeedback({ type: 'error', text: res.error });
    } else {
      setFeedback({ type: 'success', text: 'Lifetime enrolment granted and audited.' });
      e.currentTarget.reset();
    }
    setLoading(false);
  }

  async function handleRevoke(enrolmentId: string) {
    setRevokingId(enrolmentId);
    setFeedback(null);

    const res = await revokeEnrolment(enrolmentId);
    if (res?.error) {
      setFeedback({ type: 'error', text: res.error });
    } else {
      setFeedback({ type: 'success', text: 'Enrolment access revoked.' });
    }
    setRevokingId(null);
  }

  return (
    <div className="space-y-6">
      {/* Grant Manual Enrolment Form */}
      <form
        onSubmit={handleGrant}
        className="rounded-xl border border-[#E8D9C9] bg-[#F6F0E7]/50 p-5 space-y-4"
      >
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B96549]">
          <UserPlus className="h-4 w-4" />
          <span>Grant Manual Lifetime Access (Audited)</span>
        </div>

        {feedback && (
          <div
            className={`p-3 rounded-lg text-xs border ${
              feedback.type === 'error'
                ? 'bg-red-50 text-red-800 border-red-200'
                : 'bg-emerald-50 text-emerald-800 border-emerald-200'
            }`}
          >
            {feedback.text}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#35251F]">Student</label>
            {students.length > 0 ? (
              <select
                name="user_id"
                required
                className="w-full h-10 rounded-lg border border-[#E8D9C9] bg-white px-3 text-xs text-[#35251F] focus:outline-none focus:ring-2 focus:ring-[#B96549]"
              >
                <option value="">Select a registered student...</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.full_name || s.id.slice(0, 8)} ({s.role})
                  </option>
                ))}
              </select>
            ) : (
              <Input
                name="user_id"
                required
                placeholder="Student UUID (from Supabase profiles)"
                className="text-xs font-mono"
              />
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#35251F]">Course</label>
            <select
              name="course_id"
              required
              className="w-full h-10 rounded-lg border border-[#E8D9C9] bg-white px-3 text-xs text-[#35251F] focus:outline-none focus:ring-2 focus:ring-[#B96549]"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          <Button type="submit" variant="primary" size="default" disabled={loading} className="h-10">
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Granting...
              </>
            ) : (
              'Grant Lifetime Access'
            )}
          </Button>
        </div>
      </form>

      {/* Enrolments List */}
      {enrolments.length > 0 ? (
        <div className="divide-y divide-[#E8D9C9]/60 rounded-xl border border-[#E8D9C9] bg-white overflow-hidden">
          {enrolments.map((enr) => (
            <div
              key={enr.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-serif font-bold text-sm text-[#35251F]">
                    {enr.student_name}
                  </span>
                  <Badge
                    variant={enr.status === 'active' ? 'default' : 'secondary'}
                    className="text-[10px] uppercase"
                  >
                    {enr.status}
                  </Badge>
                </div>
                <p className="text-[#82745F]">
                  Course: <strong className="text-[#35251F]">{enr.course_title}</strong> • Granted:{' '}
                  {new Date(enr.created_at).toLocaleDateString()}
                  {enr.granted_by && ' • Admin Grant'}
                </p>
              </div>

              {enr.status === 'active' && (
                <Button
                  onClick={() => handleRevoke(enr.id)}
                  disabled={revokingId === enr.id}
                  variant="outline"
                  size="sm"
                  className="text-xs border-red-200 text-red-700 hover:bg-red-50 gap-1.5 self-start sm:self-auto"
                >
                  {revokingId === enr.id ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <ShieldOff className="h-3.5 w-3.5" />
                  )}
                  <span>Revoke Access</span>
                </Button>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-[#E8D9C9] bg-white p-8 text-center text-xs text-[#82745F] space-y-2">
          <ShieldCheck className="h-6 w-6 text-[#B96549] mx-auto" />
          <p>
            No enrolment records loaded yet. Enrolments created via Paystack checkout or manual
            admin grant will appear here with full audit history.
          </p>
        </div>
      )}
    </div>
  );
}
