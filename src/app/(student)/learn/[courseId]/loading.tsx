export default function LearnCourseLoading() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F0E7] animate-pulse">
      {/* Header Skeleton */}
      <div className="h-16 border-b border-[#E8D9C9] bg-white px-8 flex items-center justify-between">
        <div className="h-4 w-48 bg-[#E8D9C9] rounded" />
        <div className="h-6 w-32 bg-[#E8D9C9] rounded-full" />
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12">
        {/* Main Content Area Skeleton (8 cols) */}
        <div className="lg:col-span-8 p-6 sm:p-10 space-y-8">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Player Skeleton */}
            <div className="w-full aspect-video rounded-2xl bg-[#E8D9C9]/60" />

            {/* Title Bar Skeleton */}
            <div className="flex justify-between items-center pb-6 border-b border-[#E8D9C9]">
              <div className="space-y-2">
                <div className="h-3 w-28 bg-[#E8D9C9] rounded" />
                <div className="h-8 w-80 bg-[#E8D9C9] rounded" />
              </div>
              <div className="h-9 w-32 bg-[#E8D9C9] rounded-lg" />
            </div>

            {/* Tone Drill Skeleton */}
            <div className="h-48 rounded-2xl bg-white border border-[#E8D9C9] p-6 space-y-4">
              <div className="h-5 w-40 bg-[#E8D9C9] rounded" />
              <div className="grid grid-cols-3 gap-4">
                <div className="h-24 bg-[#E8D9C9]/40 rounded-xl" />
                <div className="h-24 bg-[#E8D9C9]/40 rounded-xl" />
                <div className="h-24 bg-[#E8D9C9]/40 rounded-xl" />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Skeleton (4 cols) */}
        <div className="lg:col-span-4 border-l border-[#E8D9C9] bg-white p-6 space-y-6">
          <div className="space-y-2">
            <div className="h-3 w-24 bg-[#E8D9C9] rounded" />
            <div className="h-6 w-48 bg-[#E8D9C9] rounded" />
            <div className="h-2 w-full bg-[#E8D9C9]/60 rounded-full" />
          </div>

          <div className="space-y-4 pt-4 border-t border-[#E8D9C9]">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-10 bg-[#E8D9C9]/30 rounded-lg" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
