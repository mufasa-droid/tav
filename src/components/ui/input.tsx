import * as React from 'react';
import { cn } from '@/lib/utils';

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-11 w-full rounded-lg border border-[#E8D9C9] bg-white px-3.5 py-2 text-sm text-[#35251F] shadow-sm transition-colors duration-150',
          'placeholder:text-[#82745F]/60',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B96549] focus-visible:border-[#B96549]',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';
