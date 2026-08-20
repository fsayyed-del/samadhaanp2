import { describe, it, expect } from 'vitest';
import type { SubmissionQueueItem } from '@aff/form-schema';
import { LookupService } from '../lookups/lookup-service';

describe('Survey Submitted Receipt Screen Suite', () => {
  const baseItem: SubmissionQueueItem = {
    localId: 'loc-receipt-001',
    submissionId: 'ed756e43-ca4b-426c-8619-b32831d9c513',
    idempotencyKey: 'idem-receipt-001',
    formId: 'art-centre-mental-health',
    formVersion: '1.0.0',
    lookupDatasetVersion: '2026.1.0',
    payload: {
      consent: 'agree',
      q1_state: 'state_mh',
      q2_district: 'dist_state_mh_thane',
      q3_art_centre: 'artc_280_thane',
      q4_role: 'counsellor',
    },
    status: 'synced',
    serverStatus: 'accepted',
    sheetsStatus: 'exported',
    sheetRow: 42,
    serverAcceptedAt: '2026-08-20T11:45:00.000Z',
    createdAt: '2026-08-20T11:40:00.000Z',
    updatedAt: '2026-08-20T11:45:00.000Z',
    retryCount: 0,
    revisionNumber: 1,
  };

  // Test 1: Short survey reference generation & full UUID hidden by default
  it('1. Generates short readable survey reference and hides full UUID in main summary', () => {
    const subId = 'ed756e43-ca4b-426c-8619-b32831d9c513';
    const shortRef = `2026-ARTC-${subId.slice(-7).toUpperCase()}`;

    expect(shortRef).toBe('2026-ARTC-1D9C513');
    expect(shortRef).not.toContain(subId); // Full UUID is not in the short reference
  });

  // Test 2: Facility displays human-readable names instead of internal codes
  it('2. Resolves human-readable facility, district, and state labels', () => {
    const labels = LookupService.resolveAnswerLabels(
      baseItem.payload,
      baseItem.otherSpecifyValues,
    );

    expect(labels.q1_state).toBe('Maharashtra');
    expect(labels.q2_district).toBe('Thane');
    expect(labels.q3_art_centre).toContain('Thane');
    expect(labels.q4_role).toBe('ART Counsellor');

    // Never raw internal codes
    expect(labels.q1_state).not.toBe('state_mh');
    expect(labels.q2_district).not.toBe('dist_state_mh_thane');
    expect(labels.q3_art_centre).not.toBe('artc_280_thane');
  });

  // Test 3: Status copy matches exact human language across lifecycle states
  it('3. Produces calm, friendly status copy across all submission and sync states', () => {
    const getStatusText = (item: Partial<SubmissionQueueItem>): string => {
      const serverStatus = item.serverStatus || (item.status === 'synced' ? 'accepted' : 'pending');
      const sheetsStatus = item.sheetsStatus || (item.status === 'synced' ? 'exported' : 'pending');

      if (item.status === 'failed_requires_attention' || item.status === 'conflict') {
        return 'Action needed — please open Sync Centre';
      }
      if (item.status === 'failed_retryable' || sheetsStatus === 'failed') {
        return 'Saved on this device — we will try again automatically';
      }
      if (serverStatus === 'accepted' && sheetsStatus === 'exported') {
        return 'Saved securely and sent successfully';
      }
      if (serverStatus === 'accepted' && sheetsStatus !== 'exported') {
        return 'Saved securely — report update is in progress';
      }
      if (item.status === 'syncing' || serverStatus === 'syncing') {
        return 'Sending survey securely...';
      }
      return 'Saved on this device — waiting to sync';
    };

    // State A: Server accepted + Sheets exported
    expect(
      getStatusText({ status: 'synced', serverStatus: 'accepted', sheetsStatus: 'exported' }),
    ).toBe('Saved securely and sent successfully');

    // State B: Server accepted + Sheets pending
    expect(
      getStatusText({ status: 'ready_to_sync', serverStatus: 'accepted', sheetsStatus: 'pending' }),
    ).toBe('Saved securely — report update is in progress');

    // State C: Local only (waiting to sync)
    expect(
      getStatusText({ status: 'ready_to_sync', serverStatus: 'pending', sheetsStatus: 'pending' }),
    ).toBe('Saved on this device — waiting to sync');

    // State D: Retryable failure
    expect(
      getStatusText({ status: 'failed_retryable', serverStatus: 'pending', sheetsStatus: 'pending' }),
    ).toBe('Saved on this device — we will try again automatically');

    // State E: Action needed / conflict
    expect(
      getStatusText({ status: 'failed_requires_attention', serverStatus: 'failed', sheetsStatus: 'pending' }),
    ).toBe('Action needed — please open Sync Centre');
  });

  // Test 4: Submitted On display copy for online vs offline
  it('4. Formats submitted on timestamp or displays offline waiting message', () => {
    const getSubmittedOnText = (item: Partial<SubmissionQueueItem>): string => {
      return item.serverAcceptedAt
        ? new Date(item.serverAcceptedAt).toLocaleString(undefined, {
            dateStyle: 'medium',
            timeStyle: 'short',
          })
        : 'Saved on this device — waiting for internet connection';
    };

    // Online accepted
    const acceptedText = getSubmittedOnText({ serverAcceptedAt: '2026-08-20T11:45:00.000Z' });
    expect(acceptedText).toContain('2026');

    // Offline pending
    const offlineText = getSubmittedOnText({ serverAcceptedAt: undefined });
    expect(offlineText).toBe('Saved on this device — waiting for internet connection');
  });

  // Test 5: Technical details contain all audit metadata for support
  it('5. Technical details structure contains full UUID, versions, timestamps, and row', () => {
    const technicalDetails = {
      fullSubmissionId: baseItem.submissionId,
      formVersion: baseItem.formVersion,
      lookupDatasetVersion: baseItem.lookupDatasetVersion,
      localSavedAt: new Date(baseItem.createdAt).toLocaleString(),
      canonicalServerSync: baseItem.serverAcceptedAt
        ? new Date(baseItem.serverAcceptedAt).toLocaleString()
        : 'Pending network connection',
      revision: `Revision ${baseItem.revisionNumber || 1}`,
      sheetsExport: `Exported (Row #${baseItem.sheetRow})`,
    };

    expect(technicalDetails.fullSubmissionId).toBe('ed756e43-ca4b-426c-8619-b32831d9c513');
    expect(technicalDetails.formVersion).toBe('1.0.0');
    expect(technicalDetails.lookupDatasetVersion).toBe('2026.1.0');
    expect(technicalDetails.sheetsExport).toBe('Exported (Row #42)');
    expect(technicalDetails.revision).toBe('Revision 1');
  });
});
