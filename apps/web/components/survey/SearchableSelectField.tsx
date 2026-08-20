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
}

export function SearchableSelectField({
  options,
  value,
  onChange,
  placeholder,
  error,
  disabled,
  allowCustomInput = false,
  notFoundMessage = 'Facility not found — contact your administrator',
}: SearchableSelectFieldProps) {
  return (
    <Select
      options={options}
      value={value}
      onChange={onChange}
      placeholder={placeholder || 'Select from list or type to search...'}
      error={typeof error === 'string' ? error : undefined}
      disabled={disabled}
      allowCustomInput={allowCustomInput}
      notFoundMessage={notFoundMessage}
    />
  );
}
