import * as React from 'react';
import { CheckboxGroup, Input } from '@aff/ui';
import { applyExclusivity } from '@aff/form-schema';
import type { Option } from '@aff/form-schema';

export interface MultiChoiceFieldProps {
  id: string;
  options: Option[];
  values?: string[];
  onChange: (vals: string[]) => void;
  exclusiveOptionIds?: string[];
  otherSpecifyForOptionId?: string;
  otherSpecifyValue?: string;
  onOtherSpecifyChange?: (val: string) => void;
  error?: string | string[];
}

export function MultiChoiceField({
  id,
  options,
  values = [],
  onChange,
  exclusiveOptionIds = [],
  otherSpecifyForOptionId,
  otherSpecifyValue,
  onOtherSpecifyChange,
  error,
}: MultiChoiceFieldProps) {
  const handleToggle = (newValues: string[], changedId: string) => {
    if (exclusiveOptionIds.length > 0) {
      const isSelecting = newValues.includes(changedId);
      if (isSelecting) {
        const cleaned = applyExclusivity(values, changedId, exclusiveOptionIds);
        // If selecting an exclusive option, it becomes the sole selection
        if (exclusiveOptionIds.includes(changedId)) {
          onChange([changedId]);
          return;
        }
        // If selecting a non-exclusive option, append it to cleaned list
        onChange([...cleaned, changedId]);
        return;
      }
    }
    onChange(newValues);
  };

  const isOtherSelected =
    otherSpecifyForOptionId && values.includes(otherSpecifyForOptionId);

  return (
    <div className="space-y-3">
      <CheckboxGroup
        options={options}
        values={values}
        onChange={handleToggle}
        error={typeof error === 'string' ? error : undefined}
      />

      {isOtherSelected && onOtherSpecifyChange && (
        <div className="pl-3 border-l-2 border-[hsl(210,80%,45%)]/40 pt-1 space-y-1 animate-in fade-in duration-150">
          <Input
            id={`${id}-other-specify`}
            label="Please specify other details:"
            required
            value={otherSpecifyValue || ''}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => onOtherSpecifyChange(e.target.value)}
            placeholder="Type other details here..."
          />
        </div>
      )}
    </div>
  );
}
