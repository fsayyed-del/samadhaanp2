import * as React from 'react';
import { cn } from '../utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
  label?: string;
  description?: string;
  required?: boolean;
  showCharCount?: boolean;
  minCharCount?: number;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      error,
      label,
      description,
      required,
      id,
      value,
      maxLength,
      showCharCount = true,
      minCharCount,
      ...props
    },
    ref,
  ) => {
    const textareaId = id || React.useId();
    const errorId = error ? `${textareaId}-error` : undefined;
    const descId = description ? `${textareaId}-desc` : undefined;

    const currentLength = typeof value === 'string' ? value.length : 0;
    const hasMinWarning = minCharCount !== undefined && currentLength > 0 && currentLength < minCharCount;

    return (
      <div className="w-full space-y-1.5">
        <div className="flex items-center justify-between">
          {label && (
            <label
              htmlFor={textareaId}
              className="block text-sm font-semibold text-[hsl(220,15%,20%)]"
            >
              {label}
              {required && <span className="ml-1 text-[hsl(0,72%,48%)]" aria-hidden="true">*</span>}
            </label>
          )}
        </div>

        {description && (
          <p id={descId} className="text-xs text-[hsl(215,12%,40%)] leading-relaxed">
            {description}
          </p>
        )}

        <textarea
          id={textareaId}
          aria-invalid={Boolean(error)}
          aria-describedby={cn(descId, errorId)}
          value={value}
          maxLength={maxLength}
          rows={4}
          className={cn(
            'flex min-h-[110px] w-full rounded-md border border-[hsl(215,18%,80%)] bg-white px-3.5 py-2.5 text-sm text-[hsl(220,15%,15%)] shadow-sm placeholder:text-[hsl(215,12%,60%)] focus-visible:outline-none focus-visible:border-[hsl(210,80%,45%)] focus-visible:ring-2 focus-visible:ring-[hsl(210,80%,45%)]/20 disabled:cursor-not-allowed disabled:bg-[hsl(215,20%,95%)] disabled:opacity-75 resize-y',
            error && 'border-[hsl(0,72%,48%)] focus-visible:border-[hsl(0,72%,48%)] focus-visible:ring-[hsl(0,72%,48%)]/20',
            className,
          )}
          ref={ref}
          {...props}
        />

        <div className="flex items-center justify-between text-xs pt-0.5">
          {error ? (
            <p id={errorId} className="font-medium text-[hsl(0,72%,48%)] flex items-center gap-1" role="alert">
              <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <span>{error}</span>
            </p>
          ) : hasMinWarning ? (
            <p className="text-[hsl(38,92%,40%)] font-medium">
              Minimum {minCharCount} characters ({minCharCount - currentLength} more needed)
            </p>
          ) : (
            <div />
          )}

          {showCharCount && (
            <span className="text-[hsl(215,12%,50%)] tabular-nums ml-auto font-mono text-[11px]">
              {currentLength}
              {maxLength ? ` / ${maxLength}` : ' chars'}
            </span>
          )}
        </div>
      </div>
    );
  },
);
Textarea.displayName = 'Textarea';
