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
  return (
    <nav aria-label="Survey Sections Progress" className={cn('w-full', className)}>
      {/* Mobile view: Compact progress indicator */}
      <div className="md:hidden flex flex-col gap-2 p-3 bg-white rounded-lg border border-[hsl(215,18%,85%)] shadow-sm">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[hsl(210,80%,45%)]">
            Section {currentStepIndex + 1} of {steps.length}
          </span>
          <span className="font-medium text-[hsl(215,12%,40%)] truncate max-w-[200px]">
            {steps[currentStepIndex]?.title}
          </span>
        </div>
        {/* Progress Bar */}
        <div className="w-full h-2 bg-[hsl(215,20%,92%)] rounded-full overflow-hidden">
          <div
            className="h-full bg-[hsl(210,80%,45%)] transition-all duration-300 rounded-full"
            style={{ width: `${((currentStepIndex + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Desktop / Tablet view: Full horizontal step indicator */}
      <ol className="hidden md:flex items-center w-full justify-between gap-1 overflow-x-auto py-2">
        {steps.map((step, idx) => {
          const isCurrent = idx === currentStepIndex;
          const isPast = idx < currentStepIndex || step.isCompleted;
          const isClickable = onStepClick && (isPast || idx === currentStepIndex);

          return (
            <li
              key={step.id}
              className={cn(
                'flex items-center gap-2 flex-1 min-w-[120px]',
                idx < steps.length - 1 && "after:content-[''] after:h-[2px] after:w-full after:bg-[hsl(215,18%,88%)] after:inline-block after:flex-1",
              )}
            >
              <button
                type="button"
                disabled={!isClickable}
                onClick={() => onStepClick?.(idx)}
                aria-current={isCurrent ? 'step' : undefined}
                className={cn(
                  'flex items-center gap-2 text-left rounded-md p-1.5 transition-all text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(210,80%,45%)]',
                  isClickable ? 'cursor-pointer hover:bg-[hsl(215,20%,94%)]' : 'cursor-default',
                )}
              >
                <div
                  className={cn(
                    'w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 transition-colors',
                    isCurrent && 'bg-[hsl(210,80%,45%)] text-white ring-4 ring-[hsl(210,80%,45%)]/20',
                    isPast && !isCurrent && 'bg-[hsl(145,60%,92%)] text-[hsl(145,65%,28%)] border border-[hsl(145,50%,75%)]',
                    !isPast && !isCurrent && 'bg-[hsl(215,20%,92%)] text-[hsl(215,12%,45%)]',
                    step.hasErrors && 'bg-[hsl(0,75%,95%)] text-[hsl(0,72%,35%)] border border-[hsl(0,60%,80%)]',
                  )}
                >
                  {isPast && !isCurrent ? (
                    <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    idx + 1
                  )}
                </div>
                <div className="flex flex-col">
                  <span
                    className={cn(
                      'font-medium truncate max-w-[130px]',
                      isCurrent && 'text-[hsl(210,80%,40%)] font-bold',
                      isPast && !isCurrent && 'text-[hsl(220,15%,20%)]',
                      !isPast && !isCurrent && 'text-[hsl(215,12%,50%)]',
                    )}
                  >
                    {step.title}
                  </span>
                </div>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
