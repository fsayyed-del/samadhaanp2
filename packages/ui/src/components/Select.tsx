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
  className?: string;
}

export function Select({
  options,
  value,
  onChange,
  label,
  description,
  placeholder = 'Select an option...',
  error,
  required,
  disabled,
  searchable = true,
  className,
}: SelectProps) {
  const selectId = React.useId();
  const errorId = error ? `${selectId}-error` : undefined;
  const descId = description ? `${selectId}-desc` : undefined;

  const [isOpen, setIsOpen] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState('');
  const containerRef = React.useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.id === value);

  const filteredOptions = React.useMemo(() => {
    if (!searchTerm.trim()) return options;
    const term = searchTerm.toLowerCase();
    return options.filter(
      (opt) =>
        opt.name.toLowerCase().includes(term) ||
        (opt.code && opt.code.toLowerCase().includes(term)),
    );
  }, [options, searchTerm]);

  // Click outside listener
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={cn('w-full space-y-1.5', className)} ref={containerRef}>
      {label && (
        <label
          htmlFor={`${selectId}-button`}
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
        <button
          id={`${selectId}-button`}
          type="button"
          disabled={disabled}
          onClick={() => setIsOpen(!isOpen)}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-describedby={cn(descId, errorId)}
          className={cn(
            'flex min-h-[44px] w-full items-center justify-between rounded-md border border-[hsl(215,18%,80%)] bg-white px-3.5 py-2 text-sm text-[hsl(220,15%,15%)] shadow-sm focus-visible:outline-none focus-visible:border-[hsl(210,80%,45%)] focus-visible:ring-2 focus-visible:ring-[hsl(210,80%,45%)]/20 disabled:cursor-not-allowed disabled:bg-[hsl(215,20%,95%)] disabled:opacity-75 text-left',
            error && 'border-[hsl(0,72%,48%)]',
            !selectedOption && 'text-[hsl(215,12%,50%)]',
          )}
        >
          <span className="truncate">{selectedOption ? selectedOption.name : placeholder}</span>
          <svg
            className={cn('w-4 h-4 text-[hsl(215,12%,50%)] transition-transform flex-shrink-0 ml-2', isOpen && 'rotate-180')}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute z-50 mt-1 w-full rounded-md border border-[hsl(215,18%,80%)] bg-white shadow-lg overflow-hidden animate-in fade-in-50 duration-100">
            {searchable && options.length > 5 && (
              <div className="p-2 border-b border-[hsl(215,18%,90%)] bg-[hsl(215,20%,98%)]">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search..."
                  autoFocus
                  className="w-full rounded border border-[hsl(215,18%,80%)] bg-white px-2.5 py-1.5 text-xs text-[hsl(220,15%,15%)] focus:outline-none focus:border-[hsl(210,80%,45%)]"
                />
              </div>
            )}

            <div className="max-h-60 overflow-y-auto p-1" role="listbox">
              {filteredOptions.length === 0 ? (
                <div className="px-3 py-2 text-xs text-[hsl(215,12%,50%)] italic text-center">
                  No matching options found
                </div>
              ) : (
                filteredOptions.map((opt) => {
                  const isSelected = opt.id === value;
                  return (
                    <div
                      key={opt.id}
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        onChange(opt.id);
                        setIsOpen(false);
                        setSearchTerm('');
                      }}
                      className={cn(
                        'flex items-center justify-between px-3 py-2.5 text-sm rounded cursor-pointer transition-colors select-none min-h-[40px]',
                        isSelected
                          ? 'bg-[hsl(210,80%,45%)] text-white font-medium'
                          : 'text-[hsl(220,15%,20%)] hover:bg-[hsl(215,20%,94%)]',
                      )}
                    >
                      <span className="truncate">{opt.name}</span>
                      {isSelected && (
                        <svg className="w-4 h-4 text-white flex-shrink-0 ml-2" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>

      {error && (
        <p id={errorId} className="text-xs font-medium text-[hsl(0,72%,48%)] flex items-center gap-1 mt-1" role="alert">
          <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
