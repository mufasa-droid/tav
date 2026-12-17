import Link from 'next/link';
import {
  BookOpen,
  Users,
  CreditCard,
  Shield,
  ArrowLeft,
  Edit3,
  Receipt,
} from 'lucide-react';
import { getAdminDashboardData } from '@/features/admin/queries';
import { CreateCourseModal } from '@/components/admin/create-course-modal';
import { CourseStatusToggle } from '@/components/admin/course-status-toggle';
import { EnrolmentManager } from '@/components/admin/enrolment-manager';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const { courses, students, enrolments, payments, metrics } = await getAdminDashboardData();

  return (
    <div className="min-h-screen bg-[#F6F0E7] text-[#35251F] py-10 sm:py-16">
      <Container width="default" className="space-y-10">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 border-b border-[#E8D9C9] pb-8">
          <div className="space-y-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#82745F] hover:text-[#B96549] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Website
            </Link>
            <div className="flex items-center gap-2.5">
              <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#B96549]">
                Admin Operations Center
              </span>
              <Badge variant="secondary" className="text-[10px]">
                CMS & Enrolments
              </Badge>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#35251F]">
              TAV Language Hub Management
            </h1>
            <p className="text-sm text-[#82745F] max-w-2xl">
              Manage Yorùbá courses, curriculum modules, lifetime student enrolments, and Paystack
              transaction reconciliation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link href="/admin/content">
              <Button variant="outline" size="sm" className="border-[#E8D9C9] bg-white text-xs">
                Cultural &amp; Library CMS
              </Button>
            </Link>
            <CreateCourseModal />
          </div>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="rounded-2xl border border-[#E8D9C9] bg-white p-6 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-[#82745F]">
              <span className="text-xs font-semibold uppercase tracking-wider">Total Courses</span>
              <BookOpen className="h-4 w-4 text-[#B96549]" />
            </div>
            <div className="text-3xl font-serif font-bold text-[#35251F]">
              {metrics.coursesCount}
            </div>
            <p className="text-xs text-[#82745F]">
              {metrics.publishedCount} Published • {metrics.draftCount} Draft
            </p>
          </div>

          <div className="rounded-2xl border border-[#E8D9C9] bg-white p-6 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-[#82745F]">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Registered Students
              </span>
              <Users className="h-4 w-4 text-[#B96549]" />
            </div>
            <div className="text-3xl font-serif font-bold text-[#35251F]">
              {metrics.studentsCount}
            </div>
            <p className="text-xs text-[#82745F]">Verified user profiles</p>
          </div>

          <div className="rounded-2xl border border-[#E8D9C9] bg-white p-6 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-[#82745F]">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Active Enrolments
              </span>
              <Shield className="h-4 w-4 text-[#B96549]" />
            </div>
            <div className="text-3xl font-serif font-bold text-[#35251F]">
              {metrics.enrolmentsCount}
            </div>
            <p className="text-xs text-[#82745F]">Perpetual lifetime grants</p>
          </div>

          <div className="rounded-2xl border border-[#E8D9C9] bg-white p-6 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-[#82745F]">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Verified Revenue
              </span>
              <CreditCard className="h-4 w-4 text-[#B96549]" />
            </div>
            <div className="text-3xl font-serif font-bold text-[#35251F]">
              {formatCurrency(metrics.totalRevenue, 'NGN')}
            </div>
            <p className="text-xs text-[#82745F]">Settled via Paystack</p>
          </div>
        </div>

        {/* 1. Courses Catalogue Management */}
        <section className="space-y-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B96549]">
              Curriculum Catalogue
            </span>
            <h2 className="text-2xl font-serif font-bold text-[#35251F] mt-0.5">
              Courses & Publishing Status
            </h2>
          </div>

          <div className="rounded-2xl border border-[#E8D9C9] bg-white divide-y divide-[#E8D9C9]/60 shadow-xs overflow-hidden">
            {courses.map((course) => {
              const modCount = course.modules?.length || 0;
              const lesCount = (course.modules || []).reduce(
                (sum, m) => sum + (m.lessons?.length || 0),
                0
              );

              return (
                <div
                  key={course.id}
                  className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F6F0E7]/30 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-serif font-bold text-base sm:text-lg text-[#35251F]">
                        {course.title}
                      </h3>
                      <Badge variant="secondary" className="text-[10px] uppercase">
                        {course.level}
                      </Badge>
                    </div>
                    <p className="text-xs text-[#82745F]">
                      {modCount} {modCount === 1 ? 'Module' : 'Modules'} • {lesCount}{' '}
                      {lesCount === 1 ? 'Lesson' : 'Lessons'} •{' '}
                      <strong className="text-[#35251F]">
                        {formatCurrency(course.price_amount, course.currency)}
                      </strong>{' '}
                      • Perpetual Lifetime
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <CourseStatusToggle courseId={course.id} currentStatus={course.status} />
                    <Link href={`/admin/courses/${course.id}`}>
                      <Button variant="outline" size="sm" className="gap-1.5 text-xs border-[#E8D9C9]">
                        <Edit3 className="h-3.5 w-3.5 text-[#B96549]" />
                        <span>Manage Curriculum</span>
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 2. Enrolments & Access Control */}
        <section className="space-y-4 pt-4 border-t border-[#E8D9C9]">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B96549]">
              Entitlement Audit
            </span>
            <h2 className="text-2xl font-serif font-bold text-[#35251F] mt-0.5">
              Student Enrolments & Manual Grants
            </h2>
          </div>

          <EnrolmentManager enrolments={enrolments} students={students} courses={courses} />
        </section>

        {/* 3. Paystack Payments Ledger */}
        <section className="space-y-4 pt-4 border-t border-[#E8D9C9]">
          <div className="flex items-center gap-2">
            <Receipt className="h-5 w-5 text-[#B96549]" />
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#82745F] block">
                Transaction Reconciliation
              </span>
              <h2 className="text-2xl font-serif font-bold text-[#35251F]">
                Recent Paystack Payments
              </h2>
            </div>
          </div>

          {payments.length > 0 ? (
            <div className="rounded-2xl border border-[#E8D9C9] bg-white divide-y divide-[#E8D9C9]/60 shadow-xs overflow-hidden">
              {payments.map((p) => (
                <div
                  key={p.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <p className="font-serif font-bold text-sm text-[#35251F]">
                      {p.course_title} — {p.student_name}
                    </p>
                    <p className="text-[#82745F] font-mono">
                      {p.provider_reference} • {new Date(p.created_at).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-serif font-bold text-sm text-[#35251F]">
                      {formatCurrency(p.amount, p.currency)}
                    </span>
                    <Badge
                      variant={p.status === 'successful' ? 'default' : 'secondary'}
                      className="text-[10px] uppercase"
                    >
                      {p.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-[#E8D9C9] bg-white p-8 text-center text-xs text-[#82745F]">
              No payment transactions recorded yet. Successful and pending Paystack transactions
              will appear here automatically.
            </div>
          )}
        </section>
      </Container>
    </div>
  );
}
