import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { getAdminCourseById } from '@/features/admin/queries';
import { CourseStatusToggle } from '@/components/admin/course-status-toggle';
import { CurriculumManager } from '@/components/admin/curriculum-manager';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';

export const dynamic = 'force-dynamic';

interface AdminCourseEditorPageProps {
  params: Promise<{ courseId: string }>;
}

export default async function AdminCourseEditorPage({ params }: AdminCourseEditorPageProps) {
  const { courseId } = await params;
  const course = await getAdminCourseById(courseId);

  if (!course) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#F6F0E7] text-[#35251F] py-10 sm:py-16">
      <Container width="default" className="space-y-8">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 border-b border-[#E8D9C9] pb-6">
          <div className="space-y-2">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#82745F] hover:text-[#B96549] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Admin Center
            </Link>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#35251F]">
              {course.title}
            </h1>
            <p className="text-xs text-[#82745F] font-mono">{course.slug}</p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <CourseStatusToggle courseId={course.id} currentStatus={course.status} />
            {course.status === 'published' && (
              <Link href={`/courses/${course.slug}`} target="_blank">
                <Button variant="outline" size="sm" className="gap-1.5 text-xs border-[#E8D9C9]">
                  <ExternalLink className="h-3.5 w-3.5" /> View Live Page
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Course Settings & Curriculum Builder */}
        <CurriculumManager course={course} />
      </Container>
    </div>
  );
}
