import { Container } from '@/components/ui/container';

export default function StudentDashboardLoading() {
  return (
    <div className="min-h-screen bg-[#F6F0E7] py-12 sm:py-16 animate-pulse">
      <Container width="default">
        {/* Banner Skeleton */}
        <div className="space-y-3 border-b border-[#E8D9C9] pb-8 mb-10">
          <div className="h-4 w-36 bg-[#E8D9C9] rounded" />
          <div className="h-10 w-72 bg-[#E8D9C9] rounded" />
          <div className="h-5 w-full max-w-lg bg-[#E8D9C9]/60 rounded" />
        </div>

        {/* Metric Cards Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="rounded-2xl border border-[#E8D9C9] bg-white p-6 space-y-3"
            >
              <div className="h-3 w-28 bg-[#E8D9C9] rounded" />
              <div className="h-8 w-16 bg-[#E8D9C9] rounded" />
              <div className="h-3 w-36 bg-[#E8D9C9]/50 rounded" />
            </div>
          ))}
        </div>

        {/* Course Cards Skeleton */}
        <div className="space-y-4">
          <div className="h-6 w-48 bg-[#E8D9C9] rounded" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2].map((n) => (
              <div
                key={n}
                className="rounded-2xl border border-[#E8D9C9] bg-white overflow-hidden h-80 flex flex-col justify-between p-6"
              >
                <div className="space-y-3">
                  <div className="h-32 bg-[#E8D9C9]/40 rounded-xl" />
                  <div className="h-5 w-3/4 bg-[#E8D9C9] rounded" />
                  <div className="h-3 w-full bg-[#E8D9C9]/50 rounded" />
                </div>
                <div className="h-10 w-full bg-[#E8D9C9]/60 rounded-lg" />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
