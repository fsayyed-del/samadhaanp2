import * as React from 'react';
import { Textarea } from '@aff/ui';

export interface LongTextFieldProps {
  id: string;
  value?: string;
  onChange: (val: string) => void;
  minCharCount?: number;
  maxLength?: number;
  placeholder?: string;
  error?: string | string[];
}

export function LongTextField({
  id,
  value = '',
  onChange,
  minCharCount,
  maxLength = 2000,
  placeholder,
  error,
}: LongTextFieldProps) {
  return (
    <Textarea
      id={id}
      value={value}
      onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => onChange(e.target.value)}
      minCharCount={minCharCount}
      maxLength={maxLength}
      placeholder={placeholder || 'Enter your detailed recommendation here...'}
      error={typeof error === 'string' ? error : undefined}
    />
  );
}
