import * as React from 'react';
import { cn } from '../utils';

export interface SelectOption {
  id: string;
  name: string;
  code?: string;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  onChange: (value: string) => void;
  label?: string;
  description?: string;
  placeholder?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  searchable?: boolean;
  allowCustomInput?: boolean;
  notFoundMessage?: string;
  className?: string;
}

export function Select({
  options,
  value,
  onChange,
  label,
  description,
  placeholder = 'Type or select from list...',
  error,
  required,
  disabled,
  allowCustomInput = true,
  className,
}: SelectProps) {
  const selectId = React.useId();
  const errorId = error ? `${selectId}-error` : undefined;
  const descId = description ? `${selectId}-desc` : undefined;

  const [isOpen, setIsOpen] = React.useState(false);
  const [inputValue, setInputValue] = React.useState('');
  const containerRef = React.useRef<HTMLDivElement>(null);

  // Sync display input with current value
  React.useEffect(() => {
    const matched = options.find((opt) => opt.id === value || opt.name === value);
    if (matched) {
      setInputValue(matched.name);
    } else if (value) {
      setInputValue(value);
    } else {
      setInputValue('');
    }
  }, [value, options]);

  const filteredOptions = React.useMemo(() => {
    if (!inputValue.trim()) return options;
    const term = inputValue.toLowerCase().trim();
    return options.filter(
      (opt) =>
        opt.name.toLowerCase().includes(term) ||
        (opt.code && opt.code.toLowerCase().includes(term)) ||
        opt.id.toLowerCase().includes(term),
    );
  }, [options, inputValue]);

  // Click outside listener
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        if (allowCustomInput) {
          if (inputValue.trim()) {
            const matched = options.find(
              (o) => o.name.toLowerCase() === inputValue.trim().toLowerCase() || o.id === inputValue.trim(),
            );
            onChange(matched ? matched.name : inputValue.trim());
          }
        } else {
          // Revert back if strict selection
          const matched = options.find((opt) => opt.id === value || opt.name === value);
          if (matched) {
            setInputValue(matched.name);
          } else {
            setInputValue('');
            if (value) onChange('');
          }
        }
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [allowCustomInput, inputValue, options, value, onChange]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    setInputValue(text);
    setIsOpen(true);
    onChange(text);
  };

  const handleSelectOption = (opt: SelectOption) => {
    setInputValue(opt.name);
    onChange(opt.name);
    setIsOpen(false);
  };

  return (
    <div className={cn('w-full space-y-1.5', className)} ref={containerRef}>
      {label && (
        <label
          htmlFor={`${selectId}-input`}
          className="block text-sm font-semibold text-[hsl(220,15%,20%)]"
        >
          {label}
          {required && <span className="ml-1 text-[hsl(0,72%,48%)]" aria-hidden="true">*</span>}
        </label>
      )}

      {description && (
        <p id={descId} className="text-xs text-[hsl(215,12%,40%)] leading-relaxed">
          {description}
        </p>
      )}

      <div className="relative">
        <div className="relative flex items-center">
          <input
            id={`${selectId}-input`}
            type="text"
            role="combobox"
            aria-expanded={isOpen}
            aria-controls={`${selectId}-listbox`}
            aria-describedby={cn(descId, errorId)}
            value={inputValue}
            onChange={handleInputChange}
            onFocus={() => {
              if (options.length > 0) setIsOpen(true);
            }}
            placeholder={placeholder}
            disabled={disabled}
            className={cn(
              'w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border text-sm transition-all focus:outline-hidden pr-10',
              'bg-white text-[hsl(220,15%,15%)] placeholder:text-[hsl(215,12%,60%)]',
              error
                ? 'border-[hsl(0,72%,48%)] ring-2 ring-[hsl(0,72%,48%)]/20'
                : 'border-[hsl(215,18%,82%)] hover:border-[hsl(215,18%,70%)] focus:border-[hsl(210,80%,45%)] focus:ring-2 focus:ring-[hsl(210,80%,45%)]/20',
              disabled && 'bg-[hsl(215,20%,97%)] text-[hsl(215,12%,60%)] cursor-not-allowed opacity-60',
            )}
          />

          <div className="absolute right-3 flex items-center gap-1.5 pointer-events-none text-[hsl(215,12%,50%)]">
            {inputValue && !disabled && (
              <button
                type="button"
                aria-label="Clear input"
                tabIndex={-1}
                onClick={(e) => {
                  e.stopPropagation();
                  setInputValue('');
                  onChange('');
                }}
                className="pointer-events-auto p-0.5 hover:text-[hsl(220,15%,20%)] transition-colors rounded"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
            <svg
              className={cn('w-4 h-4 transition-transform', isOpen && 'rotate-180')}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* Dropdown Menu (optional suggestions) */}
        {isOpen && !disabled && filteredOptions.length > 0 && (
          <div
            id={`${selectId}-listbox`}
            role="listbox"
            className="absolute z-50 w-full mt-1.5 max-h-60 overflow-y-auto bg-white border border-[hsl(215,18%,82%)] rounded-lg shadow-lg p-1 animate-in fade-in zoom-in-95 duration-100"
          >
            {filteredOptions.map((opt) => {
              const isSelected = opt.id === value || opt.name === value;
              return (
                <div
                  key={opt.id}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelectOption(opt)}
                  className={cn(
                    'flex items-center justify-between px-3 py-2 text-sm rounded cursor-pointer transition-colors select-none min-h-[38px]',
                    isSelected
                      ? 'bg-[hsl(210,80%,45%)] text-white font-medium'
                      : 'text-[hsl(220,15%,20%)] hover:bg-[hsl(215,20%,94%)]',
                  )}
                >
                  <span className="truncate">{opt.name}</span>
                  {opt.code && (
                    <span
                      className={cn(
                        'text-xs ml-2 shrink-0 opacity-80',
                        isSelected ? 'text-white' : 'text-[hsl(215,12%,50%)]',
                      )}
                    >
                      ({opt.code})
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {error && (
        <p id={errorId} className="text-xs font-medium text-[hsl(0,72%,48%)] flex items-center gap-1 mt-1" role="alert">
          <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
