'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, User as UserIcon, LogOut, LayoutDashboard } from 'lucide-react';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { cn, getFirstName } from '@/lib/utils';
import { createClient } from '@/lib/supabase/client';
import { signOut } from '@/features/auth/actions';

interface SessionUser {
  id: string;
  email?: string;
  fullName?: string;
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [user, setUser] = React.useState<SessionUser | null>(null);
  const [signingOut, setSigningOut] = React.useState(false);
  const pathname = usePathname();

  // Listen to Supabase auth state changes
  React.useEffect(() => {
    try {
      const supabase = createClient();
      supabase.auth.getUser().then(({ data }) => {
        if (data.user) {
          setUser({
            id: data.user.id,
            email: data.user.email,
            fullName: getFirstName(
              (data.user.user_metadata?.given_name as string) ||
                (data.user.user_metadata?.full_name as string) ||
                (data.user.user_metadata?.name as string),
              data.user.email,
              'Dashboard'
            ),
          });
        } else {
          setUser(null);
        }
      });

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          setUser({
            id: session.user.id,
            email: session.user.email,
            fullName: getFirstName(
              (session.user.user_metadata?.given_name as string) ||
                (session.user.user_metadata?.full_name as string) ||
                (session.user.user_metadata?.name as string),
              session.user.email,
              'Dashboard'
            ),
          });
        } else {
          setUser(null);
        }
      });

      return () => {
        subscription.unsubscribe();
      };
    } catch {
      // In unconfigured/offline dev mode, keep user as null
    }
  }, []);

  // Close mobile menu on route change
  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Close mobile menu on Escape key press
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Lock body scroll when mobile menu is open
  React.useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  async function handleSignOut() {
    setSigningOut(true);
    await signOut();
    setUser(null);
    setSigningOut(false);
  }

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#E8D9C9] bg-[#F6F0E7]/90 backdrop-blur-md transition-colors">
      <Container>
        <div className="flex h-20 items-center justify-between">
          {/* Brand Logo */}
          <Logo size="md" />

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-[#35251F]"
            aria-label="Main Navigation"
          >
            <Link
              href="/courses"
              className={cn(
                'transition-colors duration-150 hover:text-[#B96549]',
                pathname.startsWith('/courses') && 'text-[#B96549] font-semibold'
              )}
            >
              Courses
            </Link>
            <Link
              href="/translate"
              className={cn(
                'transition-colors duration-150 hover:text-[#B96549]',
                pathname.startsWith('/translate') && 'text-[#B96549] font-semibold'
              )}
            >
              Translate
            </Link>
            <Link
              href="/daily"
              className={cn(
                'transition-colors duration-150 hover:text-[#B96549]',
                pathname.startsWith('/daily') && 'text-[#B96549] font-semibold'
              )}
            >
              Daily
            </Link>
            <Link
              href="/explore"
              className={cn(
                'transition-colors duration-150 hover:text-[#B96549]',
                (pathname.startsWith('/explore') ||
                  pathname.startsWith('/stories') ||
                  pathname.startsWith('/proverbs')) &&
                  'text-[#B96549] font-semibold'
              )}
            >
              Explore
            </Link>
            <Link
              href="/library"
              className={cn(
                'transition-colors duration-150 hover:text-[#B96549]',
                pathname.startsWith('/library') && 'text-[#B96549] font-semibold'
              )}
            >
              Library
            </Link>
            <Link
              href="/about"
              className={cn(
                'transition-colors duration-150 hover:text-[#B96549]',
                pathname === '/about' && 'text-[#B96549] font-semibold'
              )}
            >
              About
            </Link>
            {user && (
              <Link
                href="/dashboard"
                className={cn(
                  'transition-colors duration-150 hover:text-[#B96549]',
                  pathname === '/dashboard' && 'text-[#B96549] font-semibold'
                )}
              >
                My Learning
              </Link>
            )}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-3">
                <Link href="/dashboard">
                  <Button variant="outline" size="sm" className="gap-2 border-[#E8D9C9] bg-white text-[#35251F]">
                    <UserIcon className="h-3.5 w-3.5 text-[#B96549]" />
                    <span className="max-w-[120px] truncate">{user.fullName || 'Dashboard'}</span>
                  </Button>
                </Link>
                <Button
                  onClick={handleSignOut}
                  disabled={signingOut}
                  variant="text"
                  size="sm"
                  className="text-xs text-[#82745F] hover:text-[#35251F] gap-1.5"
                >
                  <LogOut className="h-3.5 w-3.5" /> Sign Out
                </Button>
              </div>
            ) : (
              <>
                <Link href="/sign-in">
                  <Button variant="text" size="sm">
                    Sign In
                  </Button>
                </Link>
                <Link href="/courses">
                  <Button variant="primary" size="default">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Accessible Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-[#35251F] hover:bg-[#E8D9C9]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B96549]"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? 'Close main menu' : 'Open main menu'}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </Container>
    </header>

      {/* Accessible Mobile Navigation Drawer (rendered outside <header> so backdrop-blur doesn't clip fixed positioning) */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-20 bottom-0 z-50 overflow-y-auto bg-[#F6F0E7] px-6 py-6 flex flex-col justify-between border-t border-[#E8D9C9] md:hidden animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          <nav className="flex flex-col space-y-3 text-base font-medium text-[#35251F]">
            {user && (
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'py-2 border-b border-[#E8D9C9]/50 transition-colors hover:text-[#B96549] flex items-center gap-2',
                  pathname === '/dashboard' && 'text-[#B96549] font-semibold'
                )}
              >
                <LayoutDashboard className="h-5 w-5 text-[#B96549]" /> My Learning Dashboard
              </Link>
            )}
            <Link
              href="/courses"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'py-2 border-b border-[#E8D9C9]/50 transition-colors hover:text-[#B96549]',
                pathname.startsWith('/courses') && 'text-[#B96549] font-semibold'
              )}
            >
              Courses
            </Link>
            <Link
              href="/translate"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'py-2 border-b border-[#E8D9C9]/50 transition-colors hover:text-[#B96549]',
                pathname.startsWith('/translate') && 'text-[#B96549] font-semibold'
              )}
            >
              Translator
            </Link>
            <Link
              href="/daily"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'py-2 border-b border-[#E8D9C9]/50 transition-colors hover:text-[#B96549]',
                pathname.startsWith('/daily') && 'text-[#B96549] font-semibold'
              )}
            >
              Daily Practice
            </Link>
            <Link
              href="/explore"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'py-2 border-b border-[#E8D9C9]/50 transition-colors hover:text-[#B96549]',
                pathname.startsWith('/explore') && 'text-[#B96549] font-semibold'
              )}
            >
              Explore Yorùbá
            </Link>
            <Link
              href="/stories"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'py-2 border-b border-[#E8D9C9]/50 transition-colors hover:text-[#B96549]',
                pathname.startsWith('/stories') && 'text-[#B96549] font-semibold'
              )}
            >
              Stories
            </Link>
            <Link
              href="/proverbs"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'py-2 border-b border-[#E8D9C9]/50 transition-colors hover:text-[#B96549]',
                pathname.startsWith('/proverbs') && 'text-[#B96549] font-semibold'
              )}
            >
              Proverbs &amp; Idioms
            </Link>
            <Link
              href="/library"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'py-2 border-b border-[#E8D9C9]/50 transition-colors hover:text-[#B96549]',
                pathname.startsWith('/library') && 'text-[#B96549] font-semibold'
              )}
            >
              Knowledge Library
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'py-2 border-b border-[#E8D9C9]/50 transition-colors hover:text-[#B96549]',
                pathname === '/about' && 'text-[#B96549] font-semibold'
              )}
            >
              About
            </Link>
            {!user && (
              <Link
                href="/sign-in"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-[#E8D9C9]/50 transition-colors hover:text-[#B96549]"
              >
                Sign In
              </Link>
            )}
          </nav>

          <div className="pt-8 space-y-4">
            {user ? (
              <Button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleSignOut();
                }}
                disabled={signingOut}
                variant="outline"
                size="lg"
                className="w-full border-[#E8D9C9] bg-white text-[#35251F] gap-2"
              >
                <LogOut className="h-4 w-4" /> Sign Out ({user.fullName || user.email})
              </Button>
            ) : (
              <Link href="/courses" onClick={() => setMobileMenuOpen(false)} className="block w-full">
                <Button variant="primary" size="lg" className="w-full">
                  Get Started
                </Button>
              </Link>
            )}
            <p className="text-xs text-center text-[#82745F]">
              Yorùbá Language Learning Platform • Lifetime Access
            </p>
          </div>
        </div>
      )}
    </>
  );
}
