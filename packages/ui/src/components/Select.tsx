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
  placeholder = 'Select from list or type to search...',
  error,
  required,
  disabled,
  searchable = true,
  allowCustomInput = false,
  notFoundMessage = 'Facility not found — contact your administrator',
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
    const matched = options.find((opt) => opt.id === value);
    if (matched) {
      setInputValue(matched.name);
    } else if (value && allowCustomInput) {
      setInputValue(value);
    } else if (!value) {
      setInputValue('');
    }
  }, [value, options, allowCustomInput]);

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

  // Click outside listener: Revert unselected arbitrary text if !allowCustomInput
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        if (!allowCustomInput) {
          // If typed text matches an option exactly, pick it
          const trimmed = inputValue.trim().toLowerCase();
          const exactMatch = options.find(
            (o) => o.name.toLowerCase() === trimmed || o.id.toLowerCase() === trimmed,
          );
          if (exactMatch) {
            setInputValue(exactMatch.name);
            onChange(exactMatch.id);
          } else {
            // Revert back to the selected option name or clear
            const matched = options.find((opt) => opt.id === value);
            if (matched) {
              setInputValue(matched.name);
            } else {
              setInputValue('');
              if (value) {
                onChange('');
              }
            }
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

    if (allowCustomInput) {
      const matched = options.find(
        (o) => o.name.toLowerCase() === text.toLowerCase() || o.id === text,
      );
      onChange(matched ? matched.id : text);
    } else {
      // If user clears the input completely, clear the selected value
      if (!text.trim()) {
        onChange('');
      } else {
        // If matches exact option name, auto-select it
        const exactMatch = options.find(
          (o) => o.name.toLowerCase() === text.toLowerCase().trim(),
        );
        if (exactMatch) {
          onChange(exactMatch.id);
        }
      }
    }
  };

  const handleSelectOption = (opt: SelectOption) => {
    setInputValue(opt.name);
    onChange(opt.id);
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
            aria-haspopup="listbox"
            aria-describedby={cn(descId, errorId)}
            disabled={disabled}
            readOnly={!searchable}
            value={inputValue}
            onChange={handleInputChange}
            onFocus={() => setIsOpen(true)}
            placeholder={placeholder}
            className={cn(
              'w-full min-h-[44px] rounded-md border border-[hsl(215,18%,80%)] bg-white px-3.5 pr-10 py-2 text-sm text-[hsl(220,15%,15%)] shadow-xs transition-colors placeholder:text-[hsl(215,12%,50%)] focus:outline-none focus:border-[hsl(210,80%,45%)] focus:ring-2 focus:ring-[hsl(210,80%,45%)]/20 disabled:cursor-not-allowed disabled:bg-[hsl(215,20%,95%)] disabled:opacity-75',
              error && 'border-[hsl(0,72%,48%)] focus:border-[hsl(0,72%,48%)] focus:ring-[hsl(0,72%,48%)]/20',
            )}
          />
          <button
            type="button"
            tabIndex={-1}
            disabled={disabled}
            onClick={() => setIsOpen(!isOpen)}
            className="absolute right-2 p-1.5 text-[hsl(215,12%,50%)] hover:text-[hsl(220,15%,20%)] focus:outline-none"
            aria-label="Toggle options list"
          >
            <svg
              className={cn('w-4 h-4 transition-transform text-[hsl(215,12%,45%)]', isOpen && 'rotate-180')}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {isOpen && !disabled && (
          <div
            className="absolute z-50 mt-1 w-full rounded-md border border-[hsl(215,18%,80%)] bg-white shadow-lg overflow-hidden animate-in fade-in-50 duration-100 max-h-60 overflow-y-auto p-1"
            role="listbox"
          >
            {filteredOptions.length === 0 ? (
              <div className="px-3 py-3 text-xs text-[hsl(0,72%,45%)] font-medium text-center bg-[hsl(0,100%,98%)] rounded m-1 border border-[hsl(0,80%,90%)]">
                {allowCustomInput
                  ? inputValue
                    ? `Use entered: "${inputValue}"`
                    : 'No options available'
                  : notFoundMessage}
              </div>
            ) : (
              filteredOptions.map((opt) => {
                const isSelected = opt.id === value;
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
              })
            )}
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
