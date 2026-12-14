import Link from 'next/link';
import Image from 'next/image';
import { createClient } from '@/lib/supabase/server';
import { getStudentDashboardData } from '@/features/learning/queries';
import { getUserPaymentHistory } from '@/features/payments/actions';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Container } from '@/components/ui/container';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  BookOpen,
  PlayCircle,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  GraduationCap,
  Receipt,
} from 'lucide-react';
import { formatCurrency, getFirstName } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function StudentDashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const userId = user?.id || 'guest-learner';
  const firstName = getFirstName(
    (user?.user_metadata?.given_name as string) ||
      (user?.user_metadata?.full_name as string) ||
      (user?.user_metadata?.name as string),
    user?.email
  );

  const { enrolledCourses, catalogCourses } = await getStudentDashboardData(userId);
  const paymentHistory = user ? await getUserPaymentHistory(user.id) : [];

  const totalEnrolled = enrolledCourses.length;
  const totalCompletedLessons = enrolledCourses.reduce(
    (sum, c) => sum + c.completedLessons,
    0
  );
  const totalAvailableLessons = enrolledCourses.reduce(
    (sum, c) => sum + c.totalLessons,
    0
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F0E7] text-[#35251F]">
      <Header />

      <main className="flex-1 py-12 sm:py-16">
        <Container width="default">
          {/* Welcome Editorial Banner */}
          <div className="mb-10 sm:mb-12 space-y-3 border-b border-[#E8D9C9] pb-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#B96549]">
                Student Learning Portal
              </span>
              <span className="text-[#82745F]">•</span>
              <div className="inline-flex items-center gap-1 text-xs text-[#82745F]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#B96549]" />
                <span>Perpetual Lifetime Access</span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#35251F] leading-[1.18]">
              Ẹ n lẹ́ o, {firstName}!
            </h1>

            <p className="text-base sm:text-lg text-[#82745F] font-sans max-w-2xl leading-relaxed">
              Welcome back to your Yorùbá learning space. Practice your tonal phonetics,
              revisit recorded modules, and learn at your own pace without expiry.
            </p>
          </div>

          {/* Metric Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
            <div className="rounded-2xl border border-[#E8D9C9] bg-white p-6 shadow-xs space-y-2">
              <div className="flex items-center justify-between text-[#82745F]">
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Enrolled Courses
                </span>
                <BookOpen className="h-4 w-4 text-[#B96549]" />
              </div>
              <div className="text-3xl font-serif font-bold text-[#35251F]">
                {totalEnrolled}
              </div>
              <p className="text-xs text-[#82745F]">Perpetual lifetime entitlement</p>
            </div>

            <div className="rounded-2xl border border-[#E8D9C9] bg-white p-6 shadow-xs space-y-2">
              <div className="flex items-center justify-between text-[#82745F]">
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Completed Lessons
                </span>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              </div>
              <div className="text-3xl font-serif font-bold text-[#35251F]">
                {totalCompletedLessons}
                <span className="text-sm font-sans font-normal text-[#82745F] ml-1.5">
                  / {totalAvailableLessons}
                </span>
              </div>
              <p className="text-xs text-[#82745F]">Across all active modules</p>
            </div>

            <div className="rounded-2xl border border-[#E8D9C9] bg-white p-6 shadow-xs space-y-2">
              <div className="flex items-center justify-between text-[#82745F]">
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Learning Format
                </span>
                <GraduationCap className="h-4 w-4 text-[#B96549]" />
              </div>
              <div className="text-2xl font-serif font-bold text-[#35251F]">
                Self-Paced
              </div>
              <p className="text-xs text-[#82745F]">Recorded video & tone drills</p>
            </div>
          </div>

          {/* Enrolled Courses Section */}
          <div className="space-y-6 mb-16">
            <div className="flex items-center justify-between border-b border-[#E8D9C9] pb-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B96549]">
                  My Learning
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#35251F] mt-0.5">
                  Enrolled Yorùbá Courses
                </h2>
              </div>
              <Link href="/courses">
                <Button variant="outline" size="sm" className="gap-1.5 border-[#E8D9C9] text-xs">
                  Browse Catalogue <ArrowRight className="h-3 w-3" />
                </Button>
              </Link>
            </div>

            {enrolledCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {enrolledCourses.map((course) => (
                  <Card
                    key={course.courseId}
                    className="overflow-hidden border border-[#E8D9C9] bg-white shadow-xs hover:border-[#DCC6AE] transition-all flex flex-col justify-between"
                  >
                    <div>
                      {/* Course Card Banner */}
                      <div className="relative w-full h-40 bg-[#35251F] p-5 flex flex-col justify-between text-[#F6F0E7]">
                        <div className="flex items-center justify-between gap-2 z-10">
                          <Badge
                            variant="secondary"
                            className="text-[10px] uppercase tracking-wider"
                          >
                            {course.level}
                          </Badge>
                          <span className="text-[10px] text-[#DCC6AE] font-medium bg-black/30 px-2 py-0.5 rounded-full">
                            Lifetime Access
                          </span>
                        </div>
                        <h3 className="text-lg font-serif font-bold line-clamp-2 leading-snug z-10">
                          {course.title}
                        </h3>
                        {/* Background SVG illustration if present */}
                        {course.thumbnailPath && (
                          <div className="absolute inset-0 opacity-20 overflow-hidden">
                            <Image
                              src={course.thumbnailPath}
                              alt={course.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                        )}
                      </div>

                      <CardContent className="p-6 space-y-4">
                        <p className="text-xs text-[#82745F] line-clamp-2 leading-relaxed">
                          {course.shortDescription}
                        </p>

                        {/* Progress Bar */}
                        <div className="space-y-1.5 pt-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-[#82745F] font-medium">Curriculum Progress</span>
                            <span className="font-bold text-[#35251F] font-mono">
                              {course.progressPercentage}%
                            </span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-[#E8D9C9] overflow-hidden">
                            <div
                              className="h-full bg-[#B96549] rounded-full transition-all duration-300"
                              style={{ width: `${course.progressPercentage}%` }}
                            />
                          </div>
                          <div className="text-[11px] text-[#82745F]">
                            {course.completedLessons} of {course.totalLessons} lessons completed
                          </div>
                        </div>
                      </CardContent>
                    </div>

                    <CardFooter className="border-t border-[#E8D9C9]/60 p-6 pt-4 bg-[#F6F0E7]/20 flex items-center justify-between">
                      <div className="text-xs text-[#82745F]">
                        Self-paced recorded modules
                      </div>
                      <Link
                        href={`/learn/${course.courseId}?lessonId=${course.lastAccessedLessonId || 'les-1'}`}
                      >
                        <Button variant="primary" size="sm" className="gap-2">
                          <PlayCircle className="h-4 w-4" />
                          <span>
                            {course.completedLessons > 0 ? 'Continue Lesson' : 'Start Learning'}
                          </span>
                        </Button>
                      </Link>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-[#E8D9C9] bg-white p-12 text-center max-w-lg mx-auto space-y-4 shadow-xs">
                <div className="h-14 w-14 rounded-full bg-[#E8D9C9] text-[#B96549] flex items-center justify-center mx-auto">
                  <BookOpen className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-serif font-bold text-[#35251F]">
                  No Enrolled Courses Yet
                </h3>
                <p className="text-xs text-[#82745F] leading-relaxed">
                  Browse our course catalogue to enrol in structured Yorùbá lessons.
                  Every course purchase grants perpetual lifetime access.
                </p>
                <Link href="/courses">
                  <Button variant="primary" size="default">
                    Explore Available Courses
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* More Courses from Catalogue */}
          {catalogCourses.length > 0 && (
            <div className="space-y-6 pt-4 border-t border-[#E8D9C9]">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#82745F]">
                  Curriculum Catalogue
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#35251F] mt-0.5">
                  Available Yorùbá Courses
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {catalogCourses.map((c) => (
                  <div
                    key={c.id}
                    className="p-6 rounded-2xl border border-[#E8D9C9] bg-white flex flex-col justify-between shadow-xs hover:border-[#DCC6AE] transition-all"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary" className="text-[10px] uppercase">
                          {c.level}
                        </Badge>
                        <span className="text-xs font-serif font-bold text-[#35251F]">
                          {formatCurrency(c.price_amount, c.currency)}
                        </span>
                      </div>
                      <h4 className="font-serif font-bold text-lg text-[#35251F]">
                        {c.title}
                      </h4>
                      <p className="text-xs text-[#82745F] line-clamp-2">
                        {c.short_description || c.description}
                      </p>
                    </div>

                    <div className="pt-4 flex items-center justify-between border-t border-[#E8D9C9]/50 mt-4">
                      <span className="text-[11px] text-[#B96549] font-medium">
                        One-Time • Lifetime Access
                      </span>
                      <Link href={`/courses/${c.slug}`}>
                        <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                          View Course Details <ArrowRight className="h-3 w-3" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Payment & Purchase History */}
          {paymentHistory.length > 0 && (
            <div className="space-y-6 pt-12 mt-12 border-t border-[#E8D9C9]">
              <div className="flex items-center gap-2">
                <Receipt className="h-5 w-5 text-[#B96549]" />
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#82745F] block">
                    Transactions & Receipts
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#35251F]">
                    Payment History
                  </h3>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E8D9C9] bg-white overflow-hidden shadow-xs">
                <div className="divide-y divide-[#E8D9C9]/60">
                  {paymentHistory.map((item) => (
                    <div
                      key={item.id}
                      className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm"
                    >
                      <div className="space-y-1">
                        <p className="font-serif font-bold text-[#35251F]">{item.courseTitle}</p>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#82745F]">
                          <span className="font-mono">{item.reference}</span>
                          <span>•</span>
                          <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-serif font-bold text-[#35251F]">
                          {formatCurrency(item.amount, item.currency)}
                        </span>
                        <Badge
                          variant={item.status === 'successful' ? 'default' : 'secondary'}
                          className="text-[10px] uppercase tracking-wider"
                        >
                          {item.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </Container>
      </main>

      <Footer />
    </div>
  );
}
