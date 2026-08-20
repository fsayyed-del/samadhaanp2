import * as React from 'react';
import { cn } from '../utils';

export interface StepItem {
  id: string;
  title: string;
  isCompleted?: boolean;
  hasErrors?: boolean;
}

export interface StepperProps {
  steps: StepItem[];
  currentStepIndex: number;
  onStepClick?: (index: number) => void;
  className?: string;
}

export function Stepper({ steps, currentStepIndex, onStepClick, className }: StepperProps) {
  const currentStep = steps[currentStepIndex];
  const progressPercent = Math.round(((currentStepIndex + 1) / steps.length) * 100);

  return (
    <nav aria-label="Survey Progress" className={cn('w-full space-y-2.5', className)}>
      {/* Top row: current section title + percentage */}
      <div className="flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center px-2 py-0.5 rounded-md font-bold bg-[hsl(210,80%,92%)] text-[hsl(210,80%,35%)] shrink-0">
            Section {currentStepIndex + 1} of {steps.length}
          </span>
          <span className="font-semibold text-[hsl(220,15%,20%)] truncate">
            {currentStep?.title || `Section ${currentStepIndex + 1}`}
          </span>
        </div>
        <span className="text-[11px] font-bold text-[hsl(215,12%,45%)] shrink-0">
          {progressPercent}% completed
        </span>
      </div>

      {/* Modern animated progress bar */}
      <div className="w-full h-2 bg-[hsl(215,20%,92%)] rounded-full overflow-hidden shadow-inner">
        <div
          className="h-full bg-gradient-to-r from-[hsl(210,80%,50%)] to-[hsl(200,85%,45%)] rounded-full transition-all duration-400 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Interactive Step Dots/Pills - responsive and guaranteed never to clip or horizontally scroll awkwardly */}
      <ol className="flex items-center justify-between gap-1 sm:gap-2 pt-1">
        {steps.map((step, idx) => {
          const isCurrent = idx === currentStepIndex;
          const isPast = idx < currentStepIndex || step.isCompleted;
          const isClickable = onStepClick && isPast;

          // Short title for tooltip or compact view
          const stepNumber = idx + 1;

          return (
            <li key={step.id} className="flex-1">
              <button
                type="button"
                disabled={!isClickable}
                onClick={() => onStepClick?.(idx)}
                title={`${stepNumber}. ${step.title}`}
                aria-current={isCurrent ? 'step' : undefined}
                className={cn(
                  'w-full flex items-center justify-center py-1.5 px-1 rounded-md text-[11px] font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(210,80%,45%)]',
                  isCurrent &&
                    'bg-[hsl(210,80%,45%)] text-white shadow-xs scale-105',
                  isPast &&
                    !isCurrent &&
                    'bg-[hsl(145,55%,92%)] text-[hsl(145,65%,25%)] hover:bg-[hsl(145,55%,85%)] cursor-pointer border border-[hsl(145,50%,75%)]',
                  !isPast &&
                    !isCurrent &&
                    'bg-[hsl(215,20%,95%)] text-[hsl(215,12%,50%)] cursor-default',
                  step.hasErrors &&
                    'bg-[hsl(0,75%,95%)] text-[hsl(0,72%,35%)] border border-[hsl(0,60%,80%)]',
                )}
              >
                <span className="flex items-center justify-center gap-1">
                  {isPast && !isCurrent ? (
                    <svg className="w-3 h-3 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : null}
                  <span>{stepNumber}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
