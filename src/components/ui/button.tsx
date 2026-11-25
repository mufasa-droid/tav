import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium tracking-normal transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B96549] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F0E7] disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.99]',
  {
    variants: {
      variant: {
        // Primary: Terracotta CTA
        primary:
          'bg-[#B96549] text-white hover:bg-[#A3543A] shadow-sm hover:shadow',
        default:
          'bg-[#B96549] text-white hover:bg-[#A3543A] shadow-sm hover:shadow',
        // Secondary: Sand / Warm Beige surface
        secondary:
          'bg-[#DCC6AE] text-[#35251F] hover:bg-[#D0B598] shadow-sm',
        // Outline: Restrained Warm Beige border with Cocoa text
        outline:
          'border border-[#E8D9C9] bg-transparent text-[#35251F] hover:bg-[#E8D9C9]/50 hover:border-[#DCC6AE]',
        // Text / Ghost: Editorial plain text with subtle terracotta hover
        text:
          'text-[#35251F] hover:text-[#B96549] hover:bg-[#E8D9C9]/30 underline-offset-4',
        ghost:
          'text-[#35251F] hover:text-[#B96549] hover:bg-[#E8D9C9]/30 underline-offset-4',
        // Destructive
        destructive:
          'bg-red-700 text-white hover:bg-red-800 shadow-sm',
      },
      size: {
        default: 'h-11 px-5 py-2.5 text-sm',
        sm: 'h-9 rounded-md px-3.5 text-xs',
        lg: 'h-12 rounded-lg px-7 text-base font-medium',
        icon: 'h-10 w-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
