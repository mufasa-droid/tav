import * as React from 'react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  ...props
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <div
      className={cn(
        'space-y-3 mb-10 sm:mb-12',
        isCenter ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl',
        className
      )}
      {...props}
    >
      {eyebrow && (
        <span className="inline-block text-xs uppercase tracking-[0.2em] font-semibold text-[#B96549]">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-[#35251F] leading-[1.2]">
        {title}
      </h2>
      {description && (
        <p className="text-base sm:text-lg text-[#82745F] font-sans leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
