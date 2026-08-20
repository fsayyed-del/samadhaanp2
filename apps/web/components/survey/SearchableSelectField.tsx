import * as React from 'react';
import { Select } from '@aff/ui';
import type { SelectOption } from '@aff/ui';

export interface SearchableSelectFieldProps {
  id?: string;
  options: SelectOption[];
  value?: string;
  onChange: (val: string) => void;
  placeholder?: string;
  error?: string | string[];
  disabled?: boolean;
  allowCustomInput?: boolean;
  notFoundMessage?: string;
  otherSpecifyValue?: string;
  onOtherSpecifyChange?: (val: string) => void;
}

export function SearchableSelectField({
  id,
  options,
  value,
  onChange,
  placeholder,
  error,
  disabled,
  allowCustomInput = true,
  notFoundMessage = 'Type or select from suggestions',
  otherSpecifyValue,
  onOtherSpecifyChange,
}: SearchableSelectFieldProps) {
  const isOtherSelected =
    Boolean(value) &&
    (value?.toLowerCase().includes('other') ||
      value?.toLowerCase().includes('not_listed') ||
      value?.toLowerCase().includes('not listed') ||
      value?.toLowerCase().includes('please specify') ||
      value === 'state_other' ||
      value === 'dist_other' ||
      value?.startsWith('dist_other_') ||
      value === 'artc_other' ||
      value?.startsWith('artc_other_'));

  return (
    <div className="space-y-2">
      <Select
        options={options}
        value={value}
        onChange={onChange}
        placeholder={placeholder || 'Type or select from list...'}
        error={typeof error === 'string' ? error : undefined}
        disabled={disabled}
        allowCustomInput={allowCustomInput}
        notFoundMessage={notFoundMessage}
      />

      {isOtherSelected && onOtherSpecifyChange && (
        <div className="mt-2 p-3 rounded-lg bg-[hsl(215,25%,98%)] border border-[hsl(215,18%,85%)] space-y-1.5 animate-in fade-in slide-in-from-top-1 duration-150">
          <label
            htmlFor={`${id || 'select'}-other-specify`}
            className="block text-xs font-bold text-[hsl(220,15%,20%)]"
          >
            Please specify name / facility details: <span className="text-red-500">*</span>
          </label>
          <input
            id={`${id || 'select'}-other-specify`}
            type="text"
            value={otherSpecifyValue || ''}
            onChange={(e) => onOtherSpecifyChange(e.target.value)}
            placeholder="Type exact name here..."
            className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-[hsl(215,18%,80%)] bg-white text-[hsl(220,15%,15%)] focus:border-[hsl(210,80%,45%)] focus:ring-2 focus:ring-[hsl(210,80%,45%)]/20 outline-hidden transition-all placeholder:text-[hsl(215,12%,60%)]"
          />
        </div>
      )}
    </div>
  );
}
