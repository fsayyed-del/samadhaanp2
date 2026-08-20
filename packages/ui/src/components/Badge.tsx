import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils';

export const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold select-none border transition-colors',
  {
    variants: {
      status: {
        draft:
          'bg-[hsl(215,20%,94%)] text-[hsl(220,15%,30%)] border-[hsl(215,18%,82%)]',
        ready_to_sync:
          'bg-[hsl(210,80%,96%)] text-[hsl(210,80%,35%)] border-[hsl(210,80%,80%)]',
        syncing:
          'bg-[hsl(210,90%,95%)] text-[hsl(210,90%,30%)] border-[hsl(210,80%,75%)] animate-pulse',
        synced:
          'bg-[hsl(145,60%,94%)] text-[hsl(145,65%,28%)] border-[hsl(145,50%,75%)]',
        failed_retryable:
          'bg-[hsl(38,92%,94%)] text-[hsl(38,92%,28%)] border-[hsl(38,80%,75%)]',
        failed_requires_attention:
          'bg-[hsl(0,75%,95%)] text-[hsl(0,72%,35%)] border-[hsl(0,60%,80%)]',
        conflict:
          'bg-[hsl(280,60%,94%)] text-[hsl(280,60%,30%)] border-[hsl(280,50%,75%)]',
      },
    },
    defaultVariants: {
      status: 'draft',
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  status?:
    | 'draft'
    | 'ready_to_sync'
    | 'syncing'
    | 'synced'
    | 'failed_retryable'
    | 'failed_requires_attention'
    | 'conflict';
  children?: React.ReactNode;
  customIcon?: React.ReactNode;
}

export function Badge({ className, status = 'draft', children, customIcon, ...props }: BadgeProps) {
  const renderIcon = () => {
    if (customIcon) return customIcon;
    switch (status) {
      case 'draft':
        return (
          <svg className="w-3 h-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
        );
      case 'ready_to_sync':
        return (
          <svg className="w-3 h-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
        );
      case 'syncing':
        return (
          <svg className="w-3 h-3 flex-shrink-0 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        );
      case 'synced':
        return (
          <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        );
      case 'failed_retryable':
        return (
          <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        );
      case 'failed_requires_attention':
        return (
          <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <span className={cn(badgeVariants({ status, className }))} {...props}>
      {renderIcon()}
      {children && <span>{children}</span>}
    </span>
  );
}
