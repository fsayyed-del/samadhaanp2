import * as React from 'react';
import { cn } from '@aff/ui';

export interface AutosaveIndicatorProps {
  isSaving: boolean;
  lastSavedAt?: string;
  className?: string;
}

export function AutosaveIndicator({ isSaving, lastSavedAt, className }: AutosaveIndicatorProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 text-xs text-[hsl(215,12%,45%)] font-medium transition-opacity',
        className,
      )}
      aria-live="polite"
    >
      {isSaving ? (
        <>
          <svg className="w-3 h-3 animate-spin text-[hsl(210,80%,45%)]" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span className="text-[hsl(210,80%,40%)]">Saving draft...</span>
        </>
      ) : lastSavedAt ? (
        <>
          <svg className="w-3.5 h-3.5 text-[hsl(145,65%,38%)]" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span>Saved on this device</span>
        </>
      ) : null}
    </div>
  );
}
