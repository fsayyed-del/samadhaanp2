import * as React from 'react';
import { cn } from '@aff/ui';

export interface QuestionShellProps {
  id: string;
  label: string;
  description?: string;
  required?: boolean;
  error?: string | string[];
  children: React.ReactNode;
  className?: string;
}

export function QuestionShell({
  id,
  label,
  description,
  required,
  error,
  children,
  className,
}: QuestionShellProps) {
  const errorId = `${id}-error`;
  const descId = `${id}-desc`;

  const errorMessages = Array.isArray(error) ? error : error ? [error] : [];

  return (
    <div
      id={`question-container-${id}`}
      className={cn(
        'p-4 md:p-5 rounded-xl border bg-white shadow-sm transition-colors space-y-3',
        errorMessages.length > 0
          ? 'border-[hsl(0,72%,48%)]/60 bg-[hsl(0,100%,99.5%)] ring-1 ring-[hsl(0,72%,48%)]/20'
          : 'border-[hsl(215,18%,88%)] hover:border-[hsl(215,18%,78%)]',
        className,
      )}
    >
      <div className="space-y-1">
        <label
          htmlFor={id}
          className="block text-sm md:text-base font-bold text-[hsl(220,15%,15%)] leading-snug"
        >
          {label}
          {required && (
            <span className="ml-1 text-[hsl(0,72%,48%)]" title="Required field" aria-hidden="true">
              *
            </span>
          )}
        </label>

        {description && (
          <p id={descId} className="text-xs md:text-sm text-[hsl(215,12%,40%)] leading-relaxed">
            {description}
          </p>
        )}
      </div>

      <div className="pt-1">{children}</div>

      {errorMessages.length > 0 && (
        <div id={errorId} className="pt-1 space-y-1" role="alert">
          {errorMessages.map((msg, i) => (
            <p key={i} className="text-xs font-semibold text-[hsl(0,72%,48%)] flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <span>{msg}</span>
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
