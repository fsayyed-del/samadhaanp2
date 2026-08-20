'use client';

import * as React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { FormRenderer } from '../../../components/survey/FormRenderer';
import { DraftService } from '../../../lib/drafts/draft-service';
import { ArtCentreSurveyV1 } from '@aff/form-schema';
import type { DraftRecord } from '@aff/form-schema';

export default function SurveySessionPage() {
  const params = useParams();
  const router = useRouter();
  const localId = params?.['localId'] as string;

  const [draft, setDraft] = React.useState<DraftRecord | null>(null);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!localId) return;

    DraftService.getDraft(localId)
      .then((existing) => {
        if (existing) {
          setDraft(existing);
        } else {
          setError('Draft not found or already submitted.');
        }
      })
      .catch((err) => {
        console.error('[SurveyPage] Error fetching draft:', err);
        setError('Error loading draft from device.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [localId]);

  if (loading) {
    return (
      <div className="py-16 text-center text-xs text-[hsl(215,12%,45%)] space-y-2">
        <svg className="w-6 h-6 animate-spin mx-auto text-[hsl(210,80%,45%)]" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <p>Loading survey session...</p>
      </div>
    );
  }

  if (error || !draft) {
    return (
      <div className="max-w-md mx-auto py-12 px-4 text-center space-y-4">
        <div className="p-4 rounded-xl bg-[hsl(0,75%,96%)] text-[hsl(0,72%,35%)] text-xs font-semibold">
          {error || 'Unable to open survey session.'}
        </div>
        <button
          onClick={() => router.push('/')}
          className="text-xs font-bold text-[hsl(210,80%,45%)] underline"
        >
          Return to Form Library
        </button>
      </div>
    );
  }

  return (
    <FormRenderer
      formDef={ArtCentreSurveyV1}
      initialDraft={draft}
      onNavigateHome={() => router.push('/')}
      onNavigateSyncCentre={() => router.push('/sync')}
    />
  );
}
