'use client';

import * as React from 'react';
import { Button } from '@aff/ui';
import type { FormDefinition, SubmissionQueueItem } from '@aff/form-schema';

export interface SubmissionViewModalProps {
  item: SubmissionQueueItem;
  formDef: FormDefinition;
  onClose: () => void;
  onEdit?: () => void;
}

export function SubmissionViewModal({
  item,
  formDef,
  onClose,
  onEdit,
}: SubmissionViewModalProps) {
  const answers = (item.payload || {}) as Record<string, any>;
  const otherSpecify = item.otherSpecifyValues || {};
  const isRevision = (item.revisionNumber || 1) > 1;

  const getLabel = React.useCallback((val: any, fallback = ''): string => {
    if (!val) return fallback;
    if (typeof val === 'string') return val;
    if (typeof val === 'object') {
      return (val.en || val.hi || Object.values(val).find((v) => typeof v === 'string') || fallback) as string;
    }
    return String(val);
  }, []);

  // Resolve normalized sections from formDef (supports ART Centre 'sections' & TB Screening 'groups')
  const sections = React.useMemo(() => {
    try {
      if (formDef && Array.isArray((formDef as any).sections)) {
        return (formDef as any).sections.map((s: any) => ({
          id: s.id || 'section',
          title: getLabel(s.title, s.id || 'Section'),
          questions: (s.questions || []).map((q: any) => ({
            id: q.id,
            label: getLabel(q.label, q.id),
            type: q.type,
            options: (q.options || []).map((opt: any) => ({
              id: String(opt.id || opt.name || opt.value || ''),
              label: getLabel(opt.label, String(opt.id || opt.name || '')),
            })),
            matrix: q.matrix,
            otherSpecifyForOptionId: q.otherSpecifyForOptionId,
          })),
        }));
      }

      if (formDef && Array.isArray((formDef as any).groups)) {
        const choiceLists = (formDef as any).choiceLists || {};
        return (formDef as any).groups.map((g: any) => ({
          id: g.name || 'group',
          title: getLabel(g.label, g.name || 'Group'),
          questions: (g.fields || [])
            .filter((f: any) => f.type !== 'note')
            .map((f: any) => {
              const list = choiceLists[f.choiceList] || [];
              return {
                id: f.name,
                label: getLabel(f.label, f.name),
                type: f.type === 'select_one' ? 'single' : (f.type === 'select_multiple' ? 'multi' : 'text'),
                options: (list || []).map((opt: any) => ({
                  id: String(opt.name || opt.id || opt.value || ''),
                  label: getLabel(opt.label, String(opt.name || opt.id || '')),
                })),
              };
            }),
        }));
      }
    } catch (e) {
      console.warn('[SubmissionViewModal] Schema mapping fallback:', e);
    }

    // Fallback if schema has no sections/groups: synthesize a single section with answer keys
    return [
      {
        id: 'default_section',
        title: 'Survey Details',
        questions: Object.keys(answers).map((k) => ({
          id: k,
          label: k.replace(/_/g, ' ').toUpperCase(),
          type: Array.isArray(answers[k]) ? 'multi' : 'text',
          options: [],
        })),
      },
    ];
  }, [formDef, answers, getLabel]);

  // Helper to format question answers cleanly
  const renderAnswerValue = (q: any) => {
    try {
      const val = answers[q.id];
      if (val === undefined || val === null || val === '') {
        return <span className="text-xs italic text-[hsl(215,12%,60%)]">Not answered / Skipped</span>;
      }

      if (q.type === 'matrix' && q.matrix) {
        const matrixAnswers = (typeof val === 'object' ? val : {}) as Record<string, string>;
        return (
          <div className="mt-2 border border-[hsl(215,18%,88%)] rounded-lg overflow-hidden divide-y divide-[hsl(215,18%,92%)] bg-[hsl(215,25%,99%)]">
            {(q.matrix.rows || []).map((row: any) => {
              const selectedColId = matrixAnswers[row.id];
              const colObj = (q.matrix.columns || []).find((c: any) => String(c.id || c.name) === String(selectedColId));
              const rowLabel = getLabel(row.label, row.id);
              const colLabel = colObj ? getLabel(colObj.label, String(selectedColId)) : (selectedColId || '—');
              return (
                <div key={row.id} className="p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                  <span className="font-medium text-[hsl(220,15%,25%)]">{rowLabel}</span>
                  <span className="font-semibold px-2 py-0.5 rounded bg-[hsl(210,80%,94%)] text-[hsl(210,80%,30%)] inline-block w-fit text-[11px]">
                    {colLabel}
                  </span>
                </div>
              );
            })}
          </div>
        );
      }

      if (q.type === 'multi') {
        const arr = Array.isArray(val) ? val : [val];
        return (
          <div className="mt-1 flex flex-wrap gap-1.5 items-center">
            {arr.map((optId: any, idx: number) => {
              const optIdStr = String(optId);
              const opt = q.options?.find((o: any) => String(o.id) === optIdStr || String(o.name) === optIdStr);
              const label = opt ? getLabel(opt.label, optIdStr) : optIdStr;
              const specify = q.otherSpecifyForOptionId === optIdStr ? otherSpecify[q.id] : undefined;
              return (
                <span
                  key={`${optIdStr}-${idx}`}
                  className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[hsl(215,20%,94%)] text-[hsl(220,15%,20%)] border border-[hsl(215,18%,85%)] inline-flex items-center gap-1.5"
                >
                  {label}
                  {specify && <strong className="text-[hsl(210,80%,35%)] font-normal italic">({specify})</strong>}
                </span>
              );
            })}
          </div>
        );
      }

      if (q.type === 'single' || q.type === 'select') {
        const optIdStr = String(val);
        const opt = q.options?.find((o: any) => String(o.id) === optIdStr || String(o.name) === optIdStr);
        const label = opt ? getLabel(opt.label, optIdStr) : optIdStr;
        const specify = q.otherSpecifyForOptionId === optIdStr ? otherSpecify[q.id] : undefined;
        return (
          <div className="mt-1 text-xs font-semibold text-[hsl(220,15%,20%)] flex items-center gap-2">
            <span>{label}</span>
            {specify && (
              <span className="px-2 py-0.5 rounded bg-[hsl(38,90%,94%)] text-[hsl(38,90%,25%)] font-medium text-[11px]">
                Specification: {specify}
              </span>
            )}
          </div>
        );
      }

      if (typeof val === 'boolean') {
        return <span className="text-xs font-semibold text-[hsl(220,15%,20%)]">{val ? 'Yes' : 'No'}</span>;
      }

      return (
        <div className="mt-1 p-2 rounded-md bg-[hsl(215,25%,98%)] border border-[hsl(215,18%,88%)] text-xs text-[hsl(220,15%,20%)] whitespace-pre-wrap">
          {typeof val === 'object' ? JSON.stringify(val, null, 2) : String(val)}
        </div>
      );
    } catch (err) {
      return <span className="text-xs text-[hsl(220,15%,20%)]">{String(answers[q.id] || '')}</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-[hsl(215,18%,85%)] overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-[hsl(215,18%,88%)] flex items-center justify-between bg-[hsl(215,25%,98%)]">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[hsl(210,80%,92%)] text-[hsl(210,80%,30%)]">
                Survey Record
              </span>
              {isRevision && (
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[hsl(145,60%,92%)] text-[hsl(145,65%,25%)]">
                  Revision {item.revisionNumber} • Amended
                </span>
              )}
            </div>
            <h2 className="text-base sm:text-lg font-bold text-[hsl(220,15%,15%)] font-mono">
              {item.submissionId}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close View Modal"
            className="w-8 h-8 rounded-full hover:bg-[hsl(215,20%,90%)] flex items-center justify-center text-[hsl(215,12%,45%)] text-lg font-bold transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Audit Banner if edited */}
        {isRevision && item.editReason && (
          <div className="px-5 py-3 bg-[hsl(38,90%,96%)] border-b border-[hsl(38,80%,85%)] text-xs text-[hsl(38,90%,25%)] flex items-start gap-2">
            <span className="font-bold">Reason for Amendment:</span>
            <span>{item.editReason}</span>
          </div>
        )}

        {/* Scrollable Content grouped by section */}
        <div className="p-5 overflow-y-auto space-y-6 flex-1 divide-y divide-[hsl(215,18%,90%)]">
          {sections.map((section: any, sIdx: number) => (
            <div key={section.id} className={sIdx === 0 ? '' : 'pt-6'}>
              <h3 className="text-sm font-bold text-[hsl(210,80%,35%)] mb-3 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[hsl(210,80%,92%)] text-[hsl(210,80%,35%)] text-[11px] flex items-center justify-center font-bold">
                  {sIdx + 1}
                </span>
                {section.title}
              </h3>

              <div className="space-y-4 pl-7">
                {(section.questions || []).map((q: any) => (
                  <div key={q.id} className="space-y-1">
                    <p className="text-xs font-semibold text-[hsl(220,15%,35%)]">
                      {q.label}
                    </p>
                    {renderAnswerValue(q)}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[hsl(215,18%,88%)] bg-[hsl(215,20%,98%)] flex items-center justify-between gap-3">
          <div className="text-[11px] text-[hsl(215,12%,50%)]">
            Saved on device: {new Date(item.createdAt).toLocaleString()}
          </div>
          <div className="flex items-center gap-2">
            {onEdit && (
              <Button size="sm" onClick={onEdit} className="font-bold">
                Edit Submission
              </Button>
            )}
            <Button size="sm" variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
