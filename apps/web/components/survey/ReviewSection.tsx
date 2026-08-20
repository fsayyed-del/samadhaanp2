import * as React from 'react';
import { Button } from '@aff/ui';
import type { FormSection, AnswerMap, Question } from '@aff/form-schema';

export interface ReviewSectionProps {
  section: FormSection;
  sectionIndex: number;
  answers: AnswerMap;
  otherSpecifyValues?: Record<string, string>;
  onEditSection: (index: number) => void;
}

export function ReviewSection({
  section,
  sectionIndex,
  answers,
  otherSpecifyValues = {},
  onEditSection,
}: ReviewSectionProps) {
  const formatAnswerValue = (q: Question): string => {
    const val = answers[q.id];
    const otherVal = otherSpecifyValues[q.id];

    if (val === undefined || val === null || val === '') {
      return 'Not answered';
    }

    if (q.type === 'single' || q.type === 'select') {
      const opt = q.options?.find((o) => o.id === val);
      let label = opt ? opt.label : String(val);
      if (otherVal && q.otherSpecifyForOptionId === val) {
        label += ` (Specified: ${otherVal})`;
      }
      return label;
    }

    if (q.type === 'multi' && Array.isArray(val)) {
      if (val.length === 0) return 'None selected';
      const labels = val.map((v) => {
        const opt = q.options?.find((o) => o.id === v);
        let l = opt ? opt.label : v;
        if (otherVal && q.otherSpecifyForOptionId === v) {
          l += ` (Specified: ${otherVal})`;
        }
        return l;
      });
      return labels.join('; ');
    }

    if (q.type === 'matrix' && q.matrix && typeof val === 'object') {
      const matrixMap = val as Record<string, string>;
      return q.matrix.rows
        .map((row) => {
          const colId = matrixMap[row.id];
          const col = q.matrix?.columns.find((c) => c.id === colId);
          return `${row.label}: ${col ? col.label : 'Unanswered'}`;
        })
        .join(' | ');
    }

    return String(val);
  };

  return (
    <div className="p-5 rounded-xl border border-[hsl(215,18%,85%)] bg-white shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-[hsl(215,18%,90%)] pb-3">
        <h4 className="font-bold text-sm md:text-base text-[hsl(220,15%,20%)]">
          {sectionIndex + 1}. {section.title}
        </h4>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onEditSection(sectionIndex)}
          className="text-xs h-8 px-3"
        >
          Edit
        </Button>
      </div>

      <dl className="divide-y divide-[hsl(215,20%,94%)] text-xs space-y-2">
        {section.questions.map((q) => {
          const answerText = formatAnswerValue(q);
          const isUnanswered = answerText === 'Not answered';

          return (
            <div key={q.id} className="pt-2 first:pt-0 grid grid-cols-1 md:grid-cols-3 gap-1">
              <dt className="font-semibold text-[hsl(220,15%,35%)] md:col-span-1">
                {q.label}
              </dt>
              <dd
                className={`md:col-span-2 font-medium break-words ${
                  isUnanswered ? 'text-[hsl(0,72%,48%)] italic' : 'text-[hsl(220,15%,15%)]'
                }`}
              >
                {answerText}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
