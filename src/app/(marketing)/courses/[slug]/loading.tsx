import { Container } from '@/components/ui/container';

export default function CourseDetailLoading() {
  return (
    <div className="bg-[#F6F0E7] text-[#35251F] min-h-screen py-12 sm:py-20 animate-pulse">
      <Container width="default">
        {/* Breadcrumb Skeleton */}
        <div className="h-4 w-36 bg-[#E8D9C9] rounded mb-8" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Main Content Skeleton (8 cols) */}
          <div className="lg:col-span-8 space-y-12">
            <div className="space-y-4">
              <div className="h-6 w-32 bg-[#E8D9C9] rounded" />
              <div className="h-12 w-4/5 bg-[#E8D9C9] rounded" />
              <div className="h-6 w-full bg-[#E8D9C9]/70 rounded" />
            </div>

            {/* Banner Skeleton */}
            <div className="w-full aspect-[16/9] rounded-2xl bg-[#E8D9C9]/50" />

            {/* Overview Skeleton */}
            <div className="rounded-2xl border border-[#E8D9C9] bg-white p-8 space-y-4">
              <div className="h-4 w-28 bg-[#E8D9C9] rounded" />
              <div className="h-6 w-48 bg-[#E8D9C9] rounded" />
              <div className="space-y-2">
                <div className="h-4 w-full bg-[#E8D9C9]/60 rounded" />
                <div className="h-4 w-5/6 bg-[#E8D9C9]/60 rounded" />
                <div className="h-4 w-3/4 bg-[#E8D9C9]/60 rounded" />
              </div>
            </div>

            {/* Curriculum Skeleton */}
            <div className="space-y-6">
              <div className="h-8 w-44 bg-[#E8D9C9] rounded" />
              <div className="space-y-4">
                {[1, 2].map((n) => (
                  <div
                    key={n}
                    className="rounded-xl border border-[#E8D9C9] bg-white overflow-hidden"
                  >
                    <div className="h-14 bg-[#EFE8DE] p-4 border-b border-[#E8D9C9]" />
                    <div className="p-4 space-y-3">
                      <div className="h-4 w-3/4 bg-[#E8D9C9]/50 rounded" />
                      <div className="h-4 w-2/3 bg-[#E8D9C9]/50 rounded" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Sidebar Skeleton (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-[#E8D9C9] bg-white p-8 space-y-6">
              <div className="space-y-2 pb-6 border-b border-[#E8D9C9]">
                <div className="h-4 w-24 bg-[#E8D9C9] rounded" />
                <div className="h-10 w-36 bg-[#E8D9C9] rounded" />
              </div>
              <div className="h-12 w-full bg-[#E8D9C9] rounded-lg" />
              <div className="space-y-3 pt-4">
                <div className="h-4 w-full bg-[#E8D9C9]/60 rounded" />
                <div className="h-4 w-5/6 bg-[#E8D9C9]/60 rounded" />
                <div className="h-4 w-4/6 bg-[#E8D9C9]/60 rounded" />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
