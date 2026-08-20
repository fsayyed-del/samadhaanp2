'use client';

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
  const totalRows = rows.length;
  const allCompleted = completedRowCount === totalRows;
  const progressPercent = Math.round((completedRowCount / totalRows) * 100);

  return (
    <div className="space-y-4 w-full overflow-hidden">
      {/* Progress & Status Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl bg-[hsl(215,25%,97%)] border border-[hsl(215,18%,88%)] shadow-2xs">
        <div className="flex items-center gap-2.5">
          <div
            className={cn(
              'w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold transition-all duration-300',
              allCompleted
                ? 'bg-[hsl(145,65%,38%)] text-white shadow-xs'
                : 'bg-[hsl(210,80%,45%)] text-white shadow-xs',
            )}
          >
            {allCompleted ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <span className="tabular-nums">{completedRowCount}</span>
            )}
          </div>
          <div>
            <span className="text-xs font-bold text-[hsl(220,15%,20%)] block leading-tight">
              Evaluation Progress
            </span>
            <span className="text-[11px] text-[hsl(215,12%,45%)] leading-tight">
              {allCompleted
                ? 'All outcomes evaluated'
                : `${totalRows - completedRowCount} remaining outcome${totalRows - completedRowCount > 1 ? 's' : ''} to rate`}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-24 sm:w-32 bg-[hsl(215,18%,88%)] h-2 rounded-full overflow-hidden">
            <div
              className={cn(
                'h-full rounded-full transition-all duration-300 ease-out',
                allCompleted ? 'bg-[hsl(145,65%,40%)]' : 'bg-[hsl(210,80%,45%)]',
              )}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span
            className={cn(
              'text-xs font-extrabold tabular-nums px-2 py-0.5 rounded-md border',
              allCompleted
                ? 'bg-[hsl(145,60%,94%)] text-[hsl(145,65%,28%)] border-[hsl(145,50%,80%)]'
                : 'bg-white text-[hsl(210,80%,40%)] border-[hsl(215,18%,85%)]',
            )}
          >
            {completedRowCount}/{totalRows}
          </span>
        </div>
      </div>

      {/* Responsive Matrix Row Cards (No Horizontal Scrollbar, Pixel-Perfect Fluid Layout) */}
      <div className="space-y-3.5 w-full">
        {rows.map((row, rowIdx) => {
          const selectedColId = values[row.id];
          const isRowAnswered = Boolean(selectedColId);
          const selectedCol = columns.find((c) => c.id === selectedColId);

          return (
            <div
              key={row.id}
              className={cn(
                'rounded-xl border transition-all duration-200 p-4 sm:p-5 space-y-3.5 w-full bg-white',
                isRowAnswered
                  ? 'border-[hsl(215,18%,86%)] shadow-2xs hover:border-[hsl(210,80%,65%)]'
                  : 'border-[hsl(38,70%,80%)] bg-[hsl(38,100%,99.5%)] shadow-2xs ring-1 ring-[hsl(38,80%,65%)]/20',
              )}
            >
              {/* Row Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5 min-w-0">
                  <span
                    className={cn(
                      'w-5 h-5 rounded-md text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5',
                      isRowAnswered
                        ? 'bg-[hsl(210,80%,94%)] text-[hsl(210,80%,38%)]'
                        : 'bg-[hsl(38,90%,90%)] text-[hsl(38,92%,30%)]',
                    )}
                  >
                    {rowIdx + 1}
                  </span>
                  <div className="space-y-0.5 min-w-0">
                    <h4 className="text-sm sm:text-base font-bold text-[hsl(220,15%,15%)] leading-snug break-words">
                      {row.label}
                    </h4>
                    {selectedCol && (
                      <p className="text-xs text-[hsl(210,80%,42%)] font-semibold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[hsl(210,80%,45%)]" />
                        Selected: <span className="underline underline-offset-2">{selectedCol.label}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="shrink-0">
                  {isRowAnswered ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-[hsl(145,60%,93%)] text-[hsl(145,65%,25%)] border border-[hsl(145,50%,80%)]">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      Rated
                    </span>
                  ) : (
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[hsl(38,90%,90%)] text-[hsl(38,92%,25%)] border border-[hsl(38,80%,75%)] animate-pulse">
                      Required
                    </span>
                  )}
                </div>
              </div>

              {/* Options Grid (Fluid, 0 horizontal scroll, perfectly balanced responsive columns) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-1 w-full">
                {columns.map((col, colIdx) => {
                  const isSelected = selectedColId === col.id;
                  const optionInputId = `${id}-${row.id}-${col.id}`;

                  return (
                    <label
                      key={col.id}
                      htmlFor={optionInputId}
                      className={cn(
                        'relative flex items-center justify-between p-3 rounded-lg border text-xs sm:text-[13px] cursor-pointer select-none transition-all duration-150 min-h-[44px]',
                        isSelected
                          ? 'border-[hsl(210,80%,45%)] bg-[hsl(210,80%,45%)] text-white font-bold shadow-xs ring-2 ring-[hsl(210,80%,45%)]/25'
                          : 'border-[hsl(215,18%,86%)] bg-[hsl(215,20%,99%)] text-[hsl(220,15%,22%)] hover:bg-[hsl(215,20%,95%)] hover:border-[hsl(215,18%,75%)] active:scale-[0.99]',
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

                      <div className="flex items-center gap-2.5 min-w-0 pr-2">
                        <span
                          className={cn(
                            'w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors',
                            isSelected
                              ? 'border-white bg-white text-[hsl(210,80%,45%)]'
                              : 'border-[hsl(215,18%,65%)] bg-white',
                          )}
                        >
                          {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[hsl(210,80%,45%)]" />}
                        </span>
                        <span className="leading-snug break-words">{col.label}</span>
                      </div>

                      <span
                        className={cn(
                          'text-[10px] font-mono shrink-0 px-1.5 py-0.5 rounded',
                          isSelected
                            ? 'bg-white/20 text-white font-bold'
                            : 'bg-[hsl(215,18%,92%)] text-[hsl(215,12%,45%)]',
                        )}
                      >
                        {colIdx + 1}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
