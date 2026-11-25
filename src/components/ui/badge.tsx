import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide transition-colors focus:outline-none focus:ring-2 focus:ring-[#B96549] focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'border-[#DCC6AE] bg-[#E8D9C9]/60 text-[#35251F]',
        terracotta: 'border-[#B96549]/30 bg-[#B96549]/10 text-[#B96549]',
        secondary: 'border-[#E8D9C9] bg-white text-[#5C4E3D]',
        outline: 'border-[#E8D9C9] text-[#82745F] bg-transparent',
        destructive: 'border-red-200 bg-red-50 text-red-700',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
