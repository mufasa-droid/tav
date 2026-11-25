import * as React from 'react';
import { cn } from '@/lib/utils';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: 'default' | 'wide' | 'narrow';
}

export function Container({
  width = 'default',
  className,
  children,
  ...props
}: ContainerProps) {
  const widthClasses = {
    default: 'max-w-[1200px]',
    wide: 'max-w-[1360px]',
    narrow: 'max-w-[840px]',
  };

  return (
    <div
      className={cn(
        'w-full mx-auto px-5 sm:px-8 lg:px-16',
        widthClasses[width],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
