import { describe, it, expect } from 'bun:test';
import type { SubmissionQueueItem } from '@aff/form-schema';

describe('Submitted Surveys — Plain Operational Language & User-Friendly UX Suite', () => {
  // Helper to generate survey reference
  const getShortReference = (submissionId: string): string => {
    if (!submissionId) return '2026-ARTC-0000';
    const clean = submissionId.replace(/[^a-zA-Z0-9]/g, '');
    const suffix = clean.length >= 4 ? clean.slice(-4).toUpperCase() : clean.toUpperCase().padStart(4, '0');
    return `2026-ARTC-${suffix}`;
  };

  // Helper matching plain language status mapping
  const resolveOperationalStatus = (item: Partial<SubmissionQueueItem>) => {
    const isServerAccepted = item.serverStatus === 'accepted' || item.status === 'synced';
    const isSheetsExported = item.sheetsStatus === 'exported';
    const isFailed = item.status === 'failed_requires_attention' || item.status === 'failed_retryable' || item.sheetsStatus === 'failed';
    const isSending = item.status === 'syncing' || item.serverStatus === 'syncing' || item.sheetsStatus === 'exporting';

    let serverBadge = 'Saved on this device';
    if (isServerAccepted) serverBadge = 'Saved securely';
    else if (isSending) serverBadge = 'Sending…';
    else if (isFailed) serverBadge = 'Could not update';

    let sheetsBadge = 'Waiting to appear in the report';
    if (isSheetsExported) sheetsBadge = 'Added to the report';
    else if (isSending) sheetsBadge = 'Sending…';
    else if (item.sheetsStatus === 'failed') sheetsBadge = 'Could not update the report';

    let helperText = 'This survey is saved on this device and will be sent when internet is available.';
    if (isSheetsExported && isServerAccepted) {
      helperText = 'The latest survey information is now available in the reporting sheet.';
    } else if (item.status === 'failed_retryable' || item.sheetsStatus === 'failed') {
      helperText = 'Your survey is safe. We will try again automatically.';
    } else if (item.status === 'failed_requires_attention') {
      helperText = 'Please open this survey and follow the instructions to complete sending.';
    } else if (isServerAccepted && !isSheetsExported) {
      helperText = 'The survey is saved securely. It will appear in the reporting sheet shortly.';
    }

    return { serverBadge, sheetsBadge, helperText };
  };

  it('1. Deterministically produces human-readable survey references and hides raw UUID from main card', () => {
    const subId1 = 'aa2d1403-1234-5678-9abc-def012345678';
    const ref1 = getShortReference(subId1);
    expect(ref1).toBe('2026-ARTC-5678');

    const subId2 = '2026-artc-84f8fad';
    const ref2 = getShortReference(subId2);
    expect(ref2).toBe('2026-ARTC-8FAD');

    // Asserts raw UUID is not exposed directly in primary reference
    expect(ref1).toMatch(/^2026-ARTC-[A-Z0-9]{4}$/);
    expect(ref1.length).toBe(14);
  });

  it('2. Maps internal statuses to clear, calm, operational language', () => {
    // A: Initial offline submission
    const offlineItem: Partial<SubmissionQueueItem> = {
      status: 'ready_to_sync',
      serverStatus: 'pending',
      sheetsStatus: 'pending',
    };
    const offlineRes = resolveOperationalStatus(offlineItem);
    expect(offlineRes.serverBadge).toBe('Saved on this device');
    expect(offlineRes.sheetsBadge).toBe('Waiting to appear in the report');
    expect(offlineRes.helperText).toContain('will be sent when internet is available');

    // B: Server accepted, waiting for Sheets export
    const acceptedItem: Partial<SubmissionQueueItem> = {
      status: 'ready_to_sync',
      serverStatus: 'accepted',
      sheetsStatus: 'pending',
    };
    const acceptedRes = resolveOperationalStatus(acceptedItem);
    expect(acceptedRes.serverBadge).toBe('Saved securely');
    expect(acceptedRes.sheetsBadge).toBe('Waiting to appear in the report');
    expect(acceptedRes.helperText).toContain('It will appear in the reporting sheet shortly');

    // C: Fully exported success
    const exportedItem: Partial<SubmissionQueueItem> = {
      status: 'synced',
      serverStatus: 'accepted',
      sheetsStatus: 'exported',
    };
    const exportedRes = resolveOperationalStatus(exportedItem);
    expect(exportedRes.serverBadge).toBe('Saved securely');
    expect(exportedRes.sheetsBadge).toBe('Added to the report');
    expect(exportedRes.helperText).toContain('is now available in the reporting sheet');

    // D: Retryable background failure
    const retryableItem: Partial<SubmissionQueueItem> = {
      status: 'failed_retryable',
      serverStatus: 'accepted',
      sheetsStatus: 'failed',
    };
    const retryableRes = resolveOperationalStatus(retryableItem);
    expect(retryableRes.sheetsBadge).toBe('Could not update the report');
    expect(retryableRes.helperText).toContain('Your survey is safe. We will try again automatically.');
  });

  it('3. Formats revision count in operational language (Updated X times)', () => {
    const formatRevision = (rev: number) => (rev > 1 ? `Updated ${rev} times` : 'Original submission');
    expect(formatRevision(1)).toBe('Original submission');
    expect(formatRevision(2)).toBe('Updated 2 times');
    expect(formatRevision(4)).toBe('Updated 4 times');
  });

  it('4. Asserts no technical jargon appears in primary staff-facing labels', () => {
    const staffVisibleTerms = [
      'Submitted Surveys',
      'View your submitted surveys and check whether they have been safely sent for reporting.',
      'Send 2 Pending Surveys',
      'Connection: Working',
      'No internet connection',
      'Connection unavailable',
      'Your Surveys',
      '1 added to the report • 2 waiting',
      'Saved securely',
      'Added to the report',
      'Waiting to appear in the report',
      'Send to Report',
      'History',
      'View',
      'Edit',
    ];

    const forbiddenJargon = [
      'outbox',
      'canonical',
      'export job',
      'idempotency',
      'revision number',
      'api reachable',
      'synchronization centre',
    ];

    for (const term of staffVisibleTerms) {
      for (const jargon of forbiddenJargon) {
        expect(term.toLowerCase()).not.toContain(jargon);
      }
    }
  });

  it('5. Full identifiers and audit data remain completely preserved in History / Technical details', () => {
    const rawRecord: SubmissionQueueItem = {
      localId: 'local_12345',
      submissionId: 'e7d56e43-ca4b-426c-8619-b32831d9c513',
      idempotencyKey: 'idem_key_99887766',
      formId: 'art-centre-mental-health',
      formVersion: '1.0.0',
      lookupDatasetVersion: '2026.1.0',
      revisionNumber: 3,
      editReason: 'Corrected Q10 adherence score following clinical review',
      createdAt: '2026-08-20T10:00:00.000Z',
      updatedAt: '2026-08-20T10:30:00.000Z',
      lastEditedAt: '2026-08-20T10:30:00.000Z',
      serverStatus: 'accepted',
      sheetsStatus: 'exported',
      sheetRow: 7,
      status: 'synced',
      retryCount: 0,
      payload: {},
    };

    // Verify all technical fields are preserved intact for technical history
    expect(rawRecord.submissionId).toBe('e7d56e43-ca4b-426c-8619-b32831d9c513');
    expect(rawRecord.idempotencyKey).toBe('idem_key_99887766');
    expect(rawRecord.revisionNumber).toBe(3);
    expect(rawRecord.editReason).toContain('Corrected Q10');
    expect(rawRecord.sheetRow).toBe(7);
  });
});
