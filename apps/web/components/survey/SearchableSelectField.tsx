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
}

export function SearchableSelectField({
  options,
  value,
  onChange,
  placeholder,
  error,
  disabled,
}: SearchableSelectFieldProps) {
  return (
    <Select
      options={options}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      error={typeof error === 'string' ? error : undefined}
      disabled={disabled}
    />
  );
}
