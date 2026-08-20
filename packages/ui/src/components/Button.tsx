import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none min-h-[44px]',
  {
    variants: {
      variant: {
        default:
          'bg-[hsl(210,80%,45%)] text-white hover:bg-[hsl(210,80%,38%)] focus-visible:ring-[hsl(210,80%,45%)] shadow-sm active:translate-y-[1px]',
        secondary:
          'bg-[hsl(215,20%,93%)] text-[hsl(220,15%,20%)] hover:bg-[hsl(215,20%,88%)] focus-visible:ring-[hsl(215,20%,70%)]',
        outline:
          'border border-[hsl(215,18%,75%)] bg-white text-[hsl(220,15%,20%)] hover:bg-[hsl(215,20%,96%)] hover:border-[hsl(215,18%,60%)] focus-visible:ring-[hsl(210,80%,45%)]',
        destructive:
          'bg-[hsl(0,72%,48%)] text-white hover:bg-[hsl(0,72%,40%)] focus-visible:ring-[hsl(0,72%,48%)] shadow-sm',
        ghost:
          'text-[hsl(220,15%,20%)] hover:bg-[hsl(215,20%,93%)] focus-visible:ring-[hsl(210,80%,45%)]',
        link: 'text-[hsl(210,80%,45%)] underline-offset-4 hover:underline min-h-0 h-auto p-0',
      },
      size: {
        default: 'h-11 px-5 py-2.5',
        sm: 'h-9 px-3.5 text-xs',
        lg: 'h-12 px-8 text-base font-semibold',
        icon: 'h-11 w-11 p-0',
      },
      fullWidth: {
        true: 'w-full',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
      fullWidth: false,
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, fullWidth, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, fullWidth, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';
