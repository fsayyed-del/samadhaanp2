import * as React from 'react';
import { Card, Button, Badge } from '@aff/ui';
import type { DraftRecord } from '@aff/form-schema';

export interface DraftCardProps {
  draft: DraftRecord;
  onResume: (localId: string) => void;
  onDelete: (localId: string) => void;
}

export function DraftCard({ draft, onResume, onDelete }: DraftCardProps) {
  const [isConfirmingDelete, setIsConfirmingDelete] = React.useState(false);

  const answeredCount = Object.keys(draft.answers).filter(
    (k) => draft.answers[k] !== undefined && draft.answers[k] !== '',
  ).length;

  return (
    <Card className="p-4 sm:p-5 flex flex-col justify-between gap-4 border-[hsl(215,18%,85%)] hover:border-[hsl(215,18%,75%)] transition-colors shadow-xs">
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <Badge status="draft">Saved on this device</Badge>
          <span className="text-[11px] text-[hsl(215,12%,50%)]">
            Last edited {new Date(draft.updatedAt).toLocaleDateString()} at{' '}
            {new Date(draft.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>

        <div>
          <h4 className="text-sm font-bold text-[hsl(220,15%,15%)]">
            Draft Response • {answeredCount} question{answeredCount !== 1 ? 's' : ''} answered
          </h4>
          <p className="text-xs text-[hsl(215,12%,45%)] mt-0.5">
            Form Version: {draft.formVersion} • Section {draft.currentSectionIndex + 1}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[hsl(215,20%,94%)]">
        {isConfirmingDelete ? (
          <div className="flex items-center gap-2">
            <span className="text-xs text-[hsl(0,72%,48%)] font-semibold">Delete draft?</span>
            <Button
              size="sm"
              variant="destructive"
              onClick={() => onDelete(draft.localId)}
              className="text-xs h-7 px-2.5"
            >
              Confirm
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setIsConfirmingDelete(false)}
              className="text-xs h-7 px-2"
            >
              Cancel
            </Button>
          </div>
        ) : (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setIsConfirmingDelete(true)}
            className="text-xs h-8 text-[hsl(0,72%,48%)] hover:bg-[hsl(0,75%,96%)]"
          >
            Delete
          </Button>
        )}

        <Button
          size="sm"
          onClick={() => onResume(draft.localId)}
          className="text-xs h-8 px-4 font-semibold shadow-xs"
        >
          Resume Survey
        </Button>
      </div>
    </Card>
  );
}
