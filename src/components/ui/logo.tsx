import Link from 'next/link';
import { cn } from '@/lib/utils';

interface LogoProps {
  variant?: 'default' | 'dark' | 'light' | 'symbol-only';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  className?: string;
}

export function Logo({
  variant = 'default',
  size = 'md',
  href = '/',
  className,
}: LogoProps) {
  const isDark = variant === 'dark';
  const isLight = variant === 'light';
  const isSymbolOnly = variant === 'symbol-only';

  const sizeDimensions = {
    sm: { symbol: 24, height: 28, text: 'text-lg', hubText: 'text-[8px]' },
    md: { symbol: 32, height: 36, text: 'text-xl', hubText: 'text-[9px]' },
    lg: { symbol: 40, height: 44, text: 'text-2xl', hubText: 'text-[10px]' },
  };

  const dim = sizeDimensions[size];

  const content = (
    <span className={cn('inline-flex items-center gap-3 transition-opacity hover:opacity-90', className)}>
      {/* Abstract Linguistic Resonance Mark */}
      <svg
        width={dim.symbol}
        height={dim.symbol}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <circle
          cx="32"
          cy="32"
          r="30"
          stroke={isDark ? '#82745F' : isLight ? '#FFFFFF' : '#E8D9C9'}
          strokeWidth="1.5"
          strokeDasharray="2 3"
          opacity={isDark ? 0.5 : isLight ? 0.8 : 0.6}
        />
        <path
          d="M18 42C18 42 22 47 32 47C42 47 46 42 46 42"
          stroke={isLight ? '#FFFFFF' : '#DCC6AE'}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M16 32C16 32 23 37 32 37C41 37 48 32 48 32"
          stroke={isDark ? '#F6F0E7' : isLight ? '#FFFFFF' : '#35251F'}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M22 22C26 17 32 16 36 17C41 18.5 45 23 45 23"
          stroke={isLight ? '#FFFFFF' : '#B96549'}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <circle cx="32" cy="27" r="3" fill={isLight ? '#FFFFFF' : '#B96549'} />
      </svg>

      {!isSymbolOnly && (
        <span className="flex items-center gap-2">
          <span
            className={cn(
              'font-serif font-bold tracking-[0.08em] leading-none',
              dim.text,
              isDark ? 'text-[#F6F0E7]' : isLight ? 'text-white' : 'text-[#35251F]'
            )}
          >
            TAV
          </span>
          <span
            className={cn(
              'h-4 w-px',
              isDark ? 'bg-[#82745F]' : isLight ? 'bg-white/40' : 'bg-[#E8D9C9]'
            )}
            aria-hidden="true"
          />
          <span className="flex flex-col leading-none">
            <span
              className={cn(
                'font-sans font-semibold tracking-[0.22em] uppercase',
                dim.hubText,
                isDark ? 'text-[#F6F0E7]' : isLight ? 'text-white' : 'text-[#35251F]'
              )}
            >
              LANGUAGE
            </span>
            <span
              className={cn(
                'font-sans font-medium tracking-[0.28em] uppercase text-[7.5px]',
                isLight ? 'text-[#E8D9C9]' : 'text-[#B96549]'
              )}
            >
              HUB
            </span>
          </span>
        </span>
      )}
    </span>
  );

  if (href) {
    return (
      <Link href={href} aria-label="TAV Language Hub Home" className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B96549] rounded-md">
        {content}
      </Link>
    );
  }

  return content;
}
