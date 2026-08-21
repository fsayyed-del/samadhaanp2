'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { FormLibrary } from '../components/FormLibrary';
import { DraftService } from '../lib/drafts/draft-service';
import { LATEST_FORM_VERSION } from '@aff/form-schema';

export default function HomePage() {
  const router = useRouter();

  const handleStartNewSurvey = async () => {
    try {
      const newDraft = await DraftService.createDraft(
        LATEST_FORM_VERSION.formId,
        LATEST_FORM_VERSION.version,
        '2026.1.0',
      );
      router.push(`/survey/${newDraft.localId}`);
    } catch (err) {
      console.error('[Home] Failed to start new survey:', err);
      alert('Could not initialize survey session. Please try again.');
    }
  };

  const handleResumeDraft = (localId: string) => {
    router.push(`/survey/${localId}`);
  };

  const handleGoToSyncCentre = () => {
    router.push('/sync');
  };

  return (
    <FormLibrary
      onStartNewSurvey={handleStartNewSurvey}
      onResumeDraft={handleResumeDraft}
      onGoToSyncCentre={handleGoToSyncCentre}
    />
  );
}
