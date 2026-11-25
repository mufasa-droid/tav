import Link from 'next/link';
import { Logo } from '@/components/ui/logo';
import { Container } from '@/components/ui/container';

export function Footer() {
  return (
    <footer className="border-t border-[#E8D9C9] bg-[#EFE8DE] text-[#35251F] py-16 sm:py-20 transition-colors">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Brand Col */}
          <div className="md:col-span-6 space-y-4">
            <Logo size="md" />
            <p className="text-sm text-[#82745F] font-sans leading-relaxed max-w-md pt-2">
              A premium Yorùbá learning platform dedicated to authentic linguistic and cultural mastery. Structured self-paced video modules, native tone drills, and perpetual lifetime course access.
            </p>
          </div>

          {/* Explore Col */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#35251F]">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#82745F]">
              <li>
                <Link href="/courses" className="hover:text-[#B96549] transition-colors">
                  Course Catalogue
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#B96549] transition-colors">
                  Our Methodology
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-[#B96549] transition-colors">
                  Student Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Orthography & Trust Col */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#35251F]">
              Linguistic Integrity
            </h4>
            <p className="text-sm text-[#82745F] leading-relaxed">
              Preserving standard Yorùbá tonal orthography: <em>Àkọtọ́ Yorùbá pẹ̀lú àmì ohùn tó péye</em>.
            </p>
            <p className="text-xs text-[#82745F]/80 pt-1">
              All course entitlements grant indefinite lifetime access.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-[#E8D9C9] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#82745F]">
          <p>&copy; 2026 TAV Language Hub. All rights reserved.</p>
          <p className="text-[11px] text-[#82745F]/75">
            Designed for authentic African language acquisition.
          </p>
        </div>
      </Container>
    </footer>
  );
}
