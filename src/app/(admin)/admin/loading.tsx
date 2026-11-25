import { Container } from '@/components/ui/container';

export default function AdminDashboardLoading() {
  return (
    <div className="min-h-screen bg-[#F6F0E7] py-10 sm:py-16 animate-pulse">
      <Container width="default" className="space-y-10">
        <div className="space-y-3 border-b border-[#E8D9C9] pb-8">
          <div className="h-4 w-32 bg-[#E8D9C9] rounded" />
          <div className="h-10 w-80 bg-[#E8D9C9] rounded" />
          <div className="h-4 w-96 bg-[#E8D9C9]/60 rounded" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="rounded-2xl border border-[#E8D9C9] bg-white p-6 space-y-3">
              <div className="h-3 w-24 bg-[#E8D9C9] rounded" />
              <div className="h-8 w-16 bg-[#E8D9C9] rounded" />
              <div className="h-3 w-32 bg-[#E8D9C9]/50 rounded" />
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-[#E8D9C9] bg-white p-6 space-y-4">
          <div className="h-6 w-48 bg-[#E8D9C9] rounded" />
          <div className="h-16 bg-[#E8D9C9]/40 rounded-xl" />
          <div className="h-16 bg-[#E8D9C9]/40 rounded-xl" />
        </div>
      </Container>
    </div>
  );
}
