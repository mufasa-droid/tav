import Link from 'next/link';
import { BookOpen, Clock, ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import type { CourseWithDetails } from '@/types';

interface CourseCardProps {
  course: CourseWithDetails;
}

export function CourseCard({ course }: CourseCardProps) {
  const levelLabels: Record<string, string> = {
    beginner: 'Ìbẹ̀rẹ̀ • Beginner',
    intermediate: 'Àárín • Intermediate',
    advanced: 'Gíga • Advanced',
  };

  return (
    <Card className="flex flex-col h-full overflow-hidden hover:border-[#B96549]/50 hover:shadow-md transition-all duration-200">
      {/* Editorial Course Header Banner */}
      <div className="h-44 w-full bg-[#35251F] p-6 flex flex-col justify-between text-[#F6F0E7] relative border-b border-[#E8D9C9]/20">
        <Badge
          variant="secondary"
          className="self-start text-[11px] font-sans font-medium tracking-wider"
        >
          {levelLabels[course.level] || course.level}
        </Badge>
        <div>
          <span className="text-[10px] uppercase tracking-[0.22em] text-[#DCC6AE] font-semibold">
            Yorùbá Curriculum
          </span>
          <h3 className="text-xl font-serif font-bold line-clamp-2 mt-1 leading-snug text-[#F6F0E7]">
            {course.title}
          </h3>
        </div>
      </div>

      <CardHeader className="flex-1 pb-3">
        <CardDescription className="line-clamp-3 text-sm text-[#82745F] font-sans leading-relaxed">
          {course.short_description || course.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="pb-4 text-xs text-[#82745F] flex items-center gap-5">
        <div className="flex items-center gap-1.5">
          <BookOpen className="h-3.5 w-3.5 text-[#B96549]" />
          <span>Recorded Modules</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-[#B96549]" />
          <span>Lifetime Access</span>
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between border-t border-[#E8D9C9]/60 pt-4 bg-[#F6F0E7]/30">
        <div>
          <span className="text-[11px] text-[#82745F] block font-medium uppercase tracking-wider">
            Fee
          </span>
          <span className="text-lg font-serif font-bold text-[#35251F]">
            {formatCurrency(course.price_amount, course.currency)}
          </span>
        </div>
        <Link href={`/courses/${course.slug}`}>
          <Button variant="primary" size="sm" className="gap-1.5">
            View Course <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
