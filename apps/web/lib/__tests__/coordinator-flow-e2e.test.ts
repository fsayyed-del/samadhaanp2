import { describe, it, expect, beforeAll } from 'vitest';
import { PersistentDatabase } from '../server/db';
import { PostgresService } from '../server/postgres-pool';

describe('Coordinator Flow & Scoped Submissions Lifecycle Suite', () => {
  const coordinatorId = `coord-patel-${Date.now()}`;
  const otherCoordinatorId = `coord-other-${Date.now()}`;
  let submittedCaseId: string;
  let submittedUniqueId: string;

  beforeAll(async () => {
    const health = await PersistentDatabase.checkHealth();
    expect(health.connected).toBe(true);
  });

  it('1. Start New Survey -> Submits Phase 1 screening to PostgreSQL in transaction', async () => {
    submittedCaseId = crypto.randomUUID();
    submittedUniqueId = `GJ-AHM-CJ-2026-${Date.now().toString().slice(-4)}-${Math.floor(Math.random() * 1000)}`;

    const { caseRecord, isNew } = await PersistentDatabase.createCase(
      {
        consent_obtained: 'yes',
        Serial_Number: 15,
        staff_name: 'Ketan Patel',
        screening_state: 'gujarat',
        screening_district: 'ahmedabad',
        unique_id: submittedUniqueId,
        inmate_name: 'Govindbhai Rathod',
        inmate_type: 'under_trial',
        father_husband_name: 'Kanjibhai Rathod',
        age: 36,
        sex: 'male',
        address_city: 'Ahmedabad',
        address_country: 'india',
        screening_date: '2026-08-24',
        xray_result: 'Suspected_TB_CASE',
        symptoms_10s: ['Cough_gt_2weeks'],
        tb_past_history: 'no',
        hiv_status: 'negative',
      },
      {
        caseId: submittedCaseId,
        idempotencyKey: `coord-sub-${Date.now()}`,
        userId: coordinatorId,
        displayName: 'Ketan Patel (Prison Coordinator)',
      }
    );

    expect(isNew).toBe(true);
    expect(caseRecord.caseId).toBe(submittedCaseId);
    expect(caseRecord.uniqueId).toBe(submittedUniqueId);
    expect(caseRecord.inmateName).toBe('Govindbhai Rathod');
    expect(caseRecord.recordVersion).toBe(1);
    expect(caseRecord.createdBy).toBe(coordinatorId);
  });

  it('2. Submitted Surveys -> Shows only records submitted by the authenticated coordinator', async () => {
    // Query for authenticated coordinator
    const coordList = await PersistentDatabase.listCoordinatorSubmissions({
      userId: coordinatorId,
    });

    expect(coordList.cases.length).toBeGreaterThanOrEqual(1);
    const found = coordList.cases.find((c) => c.caseId === submittedCaseId);
    expect(found).toBeDefined();
    expect(found?.inmateName).toBe('Govindbhai Rathod');
    expect(found?.uniqueId).toBe(submittedUniqueId);
    expect(found?.recordVersion).toBe(1);

    // Query for a different coordinator (isolation check)
    const otherList = await PersistentDatabase.listCoordinatorSubmissions({
      userId: otherCoordinatorId,
    });
    const leak = otherList.cases.find((c) => c.caseId === submittedCaseId);
    expect(leak).toBeUndefined();
  });

  it('3. Edit Survey -> Amends survey, persists update to PostgreSQL, and creates audit revision', async () => {
    const editResult = await PersistentDatabase.updateCasePhase1(
      submittedCaseId,
      {
        inmate_name: 'Govindbhai Rathod',
        age: 37,
        editReason: 'Correction of inmate age from 36 to 37 upon ID verification',
      },
      {
        id: coordinatorId,
        displayName: 'Ketan Patel (Prison Coordinator)',
        role: 'coordinator',
      }
    );

    expect(editResult.success).toBe(true);
    expect(editResult.recordVersion).toBe(2);
    expect(editResult.caseRecord?.age).toBe(37);

    // Verify audit revisions in PostgreSQL
    const revs = await PostgresService.query(
      'SELECT * FROM audit_revisions WHERE case_id = $1 ORDER BY revision_number ASC',
      [submittedCaseId]
    );
    expect(revs.rows.length).toBe(2);
    expect(revs.rows[1].revision_number).toBe(2);
    expect(revs.rows[1].actor_id).toBe(coordinatorId);
    expect(revs.rows[1].edit_reason).toContain('Correction of inmate age');
  });

  it('4. Submitted Surveys -> Shows updated record v2 with date filtering and search', async () => {
    // Search by name
    const searchByName = await PersistentDatabase.listCoordinatorSubmissions({
      userId: coordinatorId,
      search: 'Govindbhai',
    });
    expect(searchByName.cases.length).toBe(1);
    expect(searchByName.cases[0].age).toBe(37);
    expect(searchByName.cases[0].recordVersion).toBe(2);

    // Search by unique ID
    const searchByUniqueId = await PersistentDatabase.listCoordinatorSubmissions({
      userId: coordinatorId,
      search: submittedUniqueId,
    });
    expect(searchByUniqueId.cases.length).toBe(1);

    // Date filtering (matching today's date)
    const dateFiltered = await PersistentDatabase.listCoordinatorSubmissions({
      userId: coordinatorId,
      startDate: '2026-08-01',
      endDate: '2026-08-31',
    });
    expect(dateFiltered.cases.length).toBeGreaterThanOrEqual(1);

    // Date filtering (non-matching past range)
    const noMatchDate = await PersistentDatabase.listCoordinatorSubmissions({
      userId: coordinatorId,
      startDate: '2025-01-01',
      endDate: '2025-01-31',
    });
    expect(noMatchDate.cases.length).toBe(0);
  });
});
