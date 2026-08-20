import * as React from 'react';

export interface ValidationSummaryProps {
  errors: Map<string, string[]>;
  onJumpToQuestion?: (questionId: string) => void;
}

export function ValidationSummary({ errors, onJumpToQuestion }: ValidationSummaryProps) {
  if (errors.size === 0) return null;

  const totalErrorCount = Array.from(errors.values()).reduce((sum, arr) => sum + arr.length, 0);

  return (
    <div
      className="p-4 rounded-lg border border-[hsl(0,72%,48%)]/80 bg-[hsl(0,100%,99%)] text-[hsl(0,72%,35%)] space-y-2 shadow-sm"
      role="alert"
      aria-labelledby="validation-summary-title"
    >
      <div className="flex items-center gap-2">
        <svg className="w-5 h-5 flex-shrink-0 text-[hsl(0,72%,48%)]" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
        <h4 id="validation-summary-title" className="text-sm font-bold text-[hsl(0,72%,35%)]">
          Please address {totalErrorCount} required item{totalErrorCount > 1 ? 's' : ''} to proceed:
        </h4>
      </div>

      <ul className="list-disc list-inside text-xs space-y-1 pl-1">
        {Array.from(errors.entries()).map(([qId, errs]) => (
          <li key={qId}>
            {onJumpToQuestion ? (
              <button
                type="button"
                onClick={() => onJumpToQuestion(qId)}
                className="underline hover:text-[hsl(0,72%,25%)] text-left focus:outline-none font-medium"
              >
                {errs.join(' ')}
              </button>
            ) : (
              <span>{errs.join(' ')}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
