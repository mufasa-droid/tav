import { Container } from '@/components/ui/container';

export default function CoursesLoading() {
  return (
    <div className="bg-[#F6F0E7] text-[#35251F] min-h-screen py-16 sm:py-24 animate-pulse">
      <Container width="default">
        {/* Header Skeleton */}
        <div className="max-w-2xl space-y-4 mb-12">
          <div className="h-4 w-28 bg-[#E8D9C9] rounded" />
          <div className="h-10 w-96 bg-[#E8D9C9] rounded" />
          <div className="h-5 w-full bg-[#E8D9C9]/60 rounded" />
        </div>

        {/* Filter Skeleton */}
        <div className="flex gap-3 mb-12 border-b border-[#E8D9C9] pb-6">
          <div className="h-9 w-28 bg-[#E8D9C9] rounded-lg" />
          <div className="h-9 w-32 bg-[#E8D9C9]/70 rounded-lg" />
          <div className="h-9 w-32 bg-[#E8D9C9]/70 rounded-lg" />
        </div>

        {/* Card Skeletons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
          {[1, 2].map((n) => (
            <div
              key={n}
              className="rounded-xl border border-[#E8D9C9] bg-white overflow-hidden shadow-sm h-96 flex flex-col justify-between p-6"
            >
              <div className="space-y-4">
                <div className="h-40 bg-[#E8D9C9]/50 rounded-lg" />
                <div className="h-6 w-3/4 bg-[#E8D9C9] rounded" />
                <div className="h-4 w-full bg-[#E8D9C9]/60 rounded" />
              </div>
              <div className="flex justify-between items-center border-t border-[#E8D9C9]/40 pt-4">
                <div className="h-6 w-20 bg-[#E8D9C9] rounded" />
                <div className="h-9 w-24 bg-[#E8D9C9] rounded" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
