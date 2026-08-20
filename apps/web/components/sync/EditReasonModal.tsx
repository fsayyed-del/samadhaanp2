'use client';

import * as React from 'react';
import { Button } from '@aff/ui';

export interface EditReasonModalProps {
  submissionId: string;
  nextRevisionNumber: number;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
  isSubmitting?: boolean;
}

export function EditReasonModal({
  submissionId,
  nextRevisionNumber,
  isOpen,
  onClose,
  onConfirm,
  isSubmitting = false,
}: EditReasonModalProps) {
  const [reason, setReason] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim() || reason.trim().length < 3) {
      setError('Please provide a specific reason for this amendment (at least 3 characters).');
      return;
    }
    setError(null);
    onConfirm(reason.trim());
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[hsl(215,18%,85%)] space-y-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[hsl(38,90%,92%)] text-[hsl(38,90%,25%)]">
              Auditable Amendment
            </span>
            <span className="text-xs font-bold text-[hsl(210,80%,40%)]">
              Revision {nextRevisionNumber}
            </span>
          </div>
          <h2 className="text-lg font-bold text-[hsl(220,15%,15%)]">
            Reason for Editing Submission
          </h2>
          <p className="text-xs text-[hsl(215,12%,40%)]">
            To preserve clinical audit integrity, all revisions are tracked with your identity and change rationale.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="edit-reason-input" className="text-xs font-bold text-[hsl(220,15%,25%)] block">
              Why are you amending this submission? <span className="text-red-500">*</span>
            </label>
            <textarea
              id="edit-reason-input"
              rows={3}
              value={reason}
              onChange={(e) => {
                setReason(e.target.value);
                if (error) setError(null);
              }}
              placeholder="e.g. Corrected ART centre facility name as per district records"
              className="w-full text-xs p-3 rounded-xl border border-[hsl(215,18%,82%)] focus:border-[hsl(210,80%,45%)] focus:ring-2 focus:ring-[hsl(210,80%,45%)]/20 outline-hidden transition-all bg-[hsl(215,25%,99%)]"
              disabled={isSubmitting}
              autoFocus
            />
            {error && (
              <p className="text-xs text-red-600 font-medium">{error}</p>
            )}
          </div>

          <div className="p-3 rounded-xl bg-[hsl(215,20%,97%)] border border-[hsl(215,18%,90%)] text-[11px] text-[hsl(215,12%,45%)] space-y-1">
            <p>
              • <strong>Submission ID:</strong> <span className="font-mono">{submissionId.slice(0, 13)}…</span>
            </p>
            <p>• Will update the existing record without creating duplicate entries.</p>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[hsl(215,18%,90%)]">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={isSubmitting || reason.trim().length < 3}
              className="font-bold shadow"
            >
              {isSubmitting ? 'Saving Revision...' : 'Save & Queue Revision'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
