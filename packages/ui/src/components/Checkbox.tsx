import * as React from 'react';
import { cn } from '../utils';

export interface CheckboxOption {
  id: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface CheckboxGroupProps {
  options: CheckboxOption[];
  values: string[];
  onChange: (values: string[], changedId: string) => void;
  label?: string;
  description?: string;
  error?: string;
  required?: boolean;
  className?: string;
}

export function CheckboxGroup({
  options,
  values,
  onChange,
  label,
  description,
  error,
  required,
  className,
}: CheckboxGroupProps) {
  const groupId = React.useId();
  const errorId = error ? `${groupId}-error` : undefined;
  const descId = description ? `${groupId}-desc` : undefined;

  const handleToggle = (id: string) => {
    const isCurrentlySelected = values.includes(id);
    const newValues = isCurrentlySelected
      ? values.filter((v) => v !== id)
      : [...values, id];
    onChange(newValues, id);
  };

  return (
    <fieldset className={cn('w-full space-y-2.5', className)} aria-describedby={cn(descId, errorId)}>
      {label && (
        <legend className="text-sm font-semibold text-[hsl(220,15%,20%)] block mb-1">
          {label}
          {required && <span className="ml-1 text-[hsl(0,72%,48%)]" aria-hidden="true">*</span>}
        </legend>
      )}

      {description && (
        <p id={descId} className="text-xs text-[hsl(215,12%,40%)] leading-relaxed mb-2">
          {description}
        </p>
      )}

      <div className="space-y-2">
        {options.map((opt) => {
          const optionId = `${groupId}-${opt.id}`;
          const isSelected = values.includes(opt.id);

          return (
            <label
              key={opt.id}
              htmlFor={optionId}
              className={cn(
                'flex items-start gap-3 p-3.5 rounded-lg border transition-all cursor-pointer select-none min-h-[48px]',
                isSelected
                  ? 'border-[hsl(210,80%,45%)] bg-[hsl(210,80%,98%)] shadow-sm ring-1 ring-[hsl(210,80%,45%)]/20'
                  : 'border-[hsl(215,18%,85%)] bg-white hover:border-[hsl(215,18%,65%)] hover:bg-[hsl(215,20%,99%)]',
                opt.disabled && 'opacity-50 cursor-not-allowed bg-[hsl(215,20%,96%)]',
              )}
            >
              <div className="relative flex items-center justify-center mt-0.5">
                <input
                  id={optionId}
                  type="checkbox"
                  value={opt.id}
                  checked={isSelected}
                  disabled={opt.disabled}
                  onChange={() => handleToggle(opt.id)}
                  className="sr-only peer"
                />
                <div
                  className={cn(
                    'w-5 h-5 rounded-md border-2 transition-all flex items-center justify-center flex-shrink-0',
                    isSelected
                      ? 'border-[hsl(210,80%,45%)] bg-[hsl(210,80%,45%)]'
                      : 'border-[hsl(215,18%,70%)] bg-white peer-focus-visible:ring-2 peer-focus-visible:ring-[hsl(210,80%,45%)] peer-focus-visible:ring-offset-1',
                  )}
                  aria-hidden="true"
                >
                  {isSelected && (
                    <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
              </div>

              <div className="flex-1 text-sm">
                <span className={cn('font-medium leading-snug block', isSelected ? 'text-[hsl(210,80%,35%)] font-semibold' : 'text-[hsl(220,15%,20%)]')}>
                  {opt.label}
                </span>
                {opt.description && (
                  <span className="text-xs text-[hsl(215,12%,45%)] mt-0.5 block leading-relaxed">
                    {opt.description}
                  </span>
                )}
              </div>
            </label>
          );
        })}
      </div>

      {error && (
        <p id={errorId} className="text-xs font-medium text-[hsl(0,72%,48%)] flex items-center gap-1 mt-1.5" role="alert">
          <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span>{error}</span>
        </p>
      )}
    </fieldset>
  );
}
