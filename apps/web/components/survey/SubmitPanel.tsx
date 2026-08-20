import * as React from 'react';
import { Button } from '@aff/ui';

export interface SubmitPanelProps {
  isSubmitting: boolean;
  onSubmit: () => void;
  onBackToReview: () => void;
  disabled?: boolean;
}

export function SubmitPanel({
  isSubmitting,
  onSubmit,
  onBackToReview,
  disabled,
}: SubmitPanelProps) {
  return (
    <div className="p-6 rounded-xl border-2 border-[hsl(210,80%,45%)]/30 bg-[hsl(210,80%,99%)] space-y-4">
      <div className="space-y-1">
        <h3 className="text-base font-bold text-[hsl(220,15%,15%)] flex items-center gap-2">
          <svg className="w-5 h-5 text-[hsl(210,80%,45%)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Ready to Submit Survey
        </h3>
        <p className="text-xs text-[hsl(215,12%,40%)] leading-relaxed">
          When you submit, your survey will be verified and stored securely in the local device queue.
          If internet is available, it will sync automatically with the server. If you are offline,
          it will safely remain on this device until you reconnect.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
        <Button
          type="button"
          onClick={onSubmit}
          disabled={disabled || isSubmitting}
          size="lg"
          className="w-full sm:w-auto font-bold px-8 shadow"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Saving to Device Outbox...
            </span>
          ) : (
            'Confirm & Submit Survey'
          )}
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={onBackToReview}
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          Back to Questionnaire
        </Button>
      </div>
    </div>
  );
}
