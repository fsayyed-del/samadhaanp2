import * as React from 'react';
import { cn } from '@aff/ui';
import type { MatrixRow, MatrixColumn } from '@aff/form-schema';

export interface MatrixSingleChoiceFieldProps {
  id: string;
  rows: MatrixRow[];
  columns: MatrixColumn[];
  values?: Record<string, string>;
  onChange: (values: Record<string, string>) => void;
  error?: string | string[];
}

export function MatrixSingleChoiceField({
  id,
  rows,
  columns,
  values = {},
  onChange,
}: MatrixSingleChoiceFieldProps) {
  const handleSelect = (rowId: string, colId: string) => {
    onChange({
      ...values,
      [rowId]: colId,
    });
  };

  const completedRowCount = rows.filter((r) => Boolean(values[r.id])).length;
  const allCompleted = completedRowCount === rows.length;

  return (
    <div className="space-y-4">
      {/* Progress pill for matrix completion */}
      <div className="flex items-center justify-between text-xs px-3 py-1.5 rounded bg-[hsl(215,20%,94%)] text-[hsl(220,15%,25%)]">
        <span className="font-medium">Completed rows:</span>
        <span
          className={cn(
            'font-bold tabular-nums',
            allCompleted ? 'text-[hsl(145,65%,30%)]' : 'text-[hsl(210,80%,40%)]',
          )}
        >
          {completedRowCount} of {rows.length}
        </span>
      </div>

      {/* Mobile-first Stacked Card Layout (< 768px) */}
      <div className="space-y-3.5 md:hidden">
        {rows.map((row) => {
          const selectedColId = values[row.id];
          const isRowAnswered = Boolean(selectedColId);

          return (
            <div
              key={row.id}
              className={cn(
                'p-3.5 rounded-lg border transition-colors space-y-2.5',
                isRowAnswered
                  ? 'border-[hsl(215,18%,82%)] bg-[hsl(215,20%,99%)]'
                  : 'border-[hsl(38,80%,75%)]/70 bg-[hsl(38,100%,99%)]',
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-bold text-[hsl(220,15%,20%)] leading-snug">
                  {row.label}
                </span>
                {isRowAnswered ? (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[hsl(145,60%,92%)] text-[hsl(145,65%,25%)] flex-shrink-0">
                    Done
                  </span>
                ) : (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[hsl(38,90%,90%)] text-[hsl(38,92%,25%)] flex-shrink-0">
                    Required
                  </span>
                )}
              </div>

              {/* Stacked Options */}
              <div className="grid grid-cols-1 gap-1.5 pt-1">
                {columns.map((col) => {
                  const isSelected = selectedColId === col.id;
                  const optionInputId = `${id}-${row.id}-${col.id}`;

                  return (
                    <label
                      key={col.id}
                      htmlFor={optionInputId}
                      className={cn(
                        'flex items-center gap-2.5 px-3 py-2.5 rounded-md border text-xs cursor-pointer select-none transition-all min-h-[44px]',
                        isSelected
                          ? 'border-[hsl(210,80%,45%)] bg-[hsl(210,80%,45%)] text-white font-semibold shadow-sm'
                          : 'border-[hsl(215,18%,85%)] bg-white text-[hsl(220,15%,20%)] hover:bg-[hsl(215,20%,95%)]',
                      )}
                    >
                      <input
                        id={optionInputId}
                        type="radio"
                        name={`${id}-${row.id}`}
                        value={col.id}
                        checked={isSelected}
                        onChange={() => handleSelect(row.id, col.id)}
                        className="sr-only"
                      />
                      <div
                        className={cn(
                          'w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0',
                          isSelected
                            ? 'border-white bg-white'
                            : 'border-[hsl(215,18%,70%)] bg-white',
                        )}
                        aria-hidden="true"
                      >
                        {isSelected && (
                          <div className="w-1.5 h-1.5 rounded-full bg-[hsl(210,80%,45%)]" />
                        )}
                      </div>
                      <span className="truncate">{col.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop Grid Layout (>= 768px) */}
      <div className="hidden md:block overflow-x-auto border border-[hsl(215,18%,85%)] rounded-lg shadow-sm">
        <table className="w-full text-left text-xs border-collapse bg-white">
          <thead>
            <tr className="bg-[hsl(215,20%,95%)] border-b border-[hsl(215,18%,85%)]">
              <th className="p-3.5 font-bold text-[hsl(220,15%,20%)] max-w-[280px]">Item</th>
              {columns.map((col) => (
                <th
                  key={col.id}
                  className="p-3.5 text-center font-bold text-[hsl(220,15%,25%)] min-w-[110px]"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[hsl(215,18%,90%)]">
            {rows.map((row, idx) => {
              const selectedColId = values[row.id];
              return (
                <tr
                  key={row.id}
                  className={cn(
                    'transition-colors',
                    idx % 2 === 0 ? 'bg-white' : 'bg-[hsl(215,20%,99%)]',
                    selectedColId ? 'hover:bg-[hsl(215,20%,97%)]' : 'bg-[hsl(38,100%,99.5%)]',
                  )}
                >
                  <td className="p-3.5 font-medium text-[hsl(220,15%,20%)] leading-snug">
                    {row.label}
                  </td>
                  {columns.map((col) => {
                    const isSelected = selectedColId === col.id;
                    const desktopInputId = `${id}-dt-${row.id}-${col.id}`;

                    return (
                      <td key={col.id} className="p-2 text-center">
                        <label
                          htmlFor={desktopInputId}
                          className={cn(
                            'inline-flex items-center justify-center p-2 rounded cursor-pointer transition-all w-full min-h-[38px]',
                            isSelected
                              ? 'bg-[hsl(210,80%,45%)] text-white font-bold'
                              : 'hover:bg-[hsl(215,20%,92%)] text-[hsl(220,15%,40%)]',
                          )}
                        >
                          <input
                            id={desktopInputId}
                            type="radio"
                            name={`${id}-dt-${row.id}`}
                            value={col.id}
                            checked={isSelected}
                            onChange={() => handleSelect(row.id, col.id)}
                            className="sr-only"
                          />
                          <div
                            className={cn(
                              'w-4 h-4 rounded-full border-2 flex items-center justify-center',
                              isSelected ? 'border-white' : 'border-[hsl(215,18%,65%)]',
                            )}
                          >
                            {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                          </div>
                        </label>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
