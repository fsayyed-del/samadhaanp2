import * as React from 'react';
import { RadioGroup, Input } from '@aff/ui';
import type { Option } from '@aff/form-schema';

export interface SingleChoiceFieldProps {
  id: string;
  options: Option[];
  value?: string;
  onChange: (val: string) => void;
  otherSpecifyForOptionId?: string;
  otherSpecifyValue?: string;
  onOtherSpecifyChange?: (val: string) => void;
  error?: string | string[];
}

export function SingleChoiceField({
  id,
  options,
  value,
  onChange,
  otherSpecifyForOptionId,
  otherSpecifyValue,
  onOtherSpecifyChange,
  error,
}: SingleChoiceFieldProps) {
  const isOtherSelected = otherSpecifyForOptionId && value === otherSpecifyForOptionId;

  return (
    <div className="space-y-3">
      <RadioGroup
        name={id}
        options={options}
        value={value}
        onChange={onChange}
        error={typeof error === 'string' ? error : undefined}
      />

      {isOtherSelected && onOtherSpecifyChange && (
        <div className="pl-3 border-l-2 border-[hsl(210,80%,45%)]/40 pt-1 space-y-1 animate-in fade-in duration-150">
          <Input
            id={`${id}-other-specify`}
            label="Please specify your response:"
            required
            value={otherSpecifyValue || ''}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => onOtherSpecifyChange(e.target.value)}
            placeholder="Type your specific details here..."
          />
        </div>
      )}
    </div>
  );
}
