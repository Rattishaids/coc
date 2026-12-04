import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC247] focus-visible:ring-offset-2 focus-visible:ring-offset-[#190D29] disabled:pointer-events-none disabled:opacity-50 active:translate-y-px cursor-pointer',
  {
    variants: {
      variant: {
        gold: 'cv-btn-gold font-bold tracking-tight',
        purple: 'cv-btn-purple',
        glow: 'cv-btn-active-glow',
        ghost:
          'text-[#F8F1FF]/85 hover:text-[#F8F1FF] hover:bg-[#481B59]/55 border border-transparent hover:border-[#B832D4]/30',
        destructive:
          'bg-[#E45C55] text-[#F8F1FF] border border-[#F28C87]/50 hover:bg-[#d84c45]',
      },
      size: {
        sm: 'h-9 px-3.5 text-xs',
        md: 'h-10 px-4.5 text-sm',
        lg: 'h-12 px-6 text-base',
        icon: 'h-10 w-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'gold',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, type = 'button', ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : type}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { buttonVariants };
