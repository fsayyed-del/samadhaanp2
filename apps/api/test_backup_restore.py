import sqlite3, os

db_staging = '/tmp/samadhaan_p2_staging.db'
db_restored = '/tmp/samadhaan_p2_restored.db'
backup_dump = '/tmp/samadhaan_p2_dump.sql'

for p in [db_staging, db_restored, backup_dump]:
    if os.path.exists(p):
        os.remove(p)

conn1 = sqlite3.connect(db_staging)
cur1 = conn1.cursor()

# Schema definition
cur1.execute('''
CREATE TABLE cases (
    case_id TEXT PRIMARY KEY,
    unique_id TEXT UNIQUE NOT NULL,
    state_code TEXT NOT NULL,
    district_code TEXT NOT NULL,
    serial_number INTEGER NOT NULL,
    inmate_name TEXT NOT NULL,
    age INTEGER NOT NULL,
    sex TEXT NOT NULL,
    xray_result TEXT NOT NULL,
    hiv_status TEXT NOT NULL,
    followup_required INTEGER NOT NULL,
    record_version INTEGER NOT NULL,
    created_at TEXT NOT NULL
);
''')

cur1.execute('''
CREATE TABLE follow_ups (
    case_id TEXT PRIMARY KEY,
    tb_diagnosed TEXT,
    att_start_date TEXT,
    record_version INTEGER NOT NULL,
    updated_at TEXT NOT NULL,
    FOREIGN KEY(case_id) REFERENCES cases(case_id)
);
''')

cur1.execute('''
CREATE TABLE audit_revisions (
    id TEXT PRIMARY KEY,
    case_id TEXT NOT NULL,
    revision_number INTEGER NOT NULL,
    actor_id TEXT NOT NULL,
    edit_reason TEXT NOT NULL,
    created_at TEXT NOT NULL
);
''')

# Populate with test staging cases
sample_cases = [
    ('case-001', 'GJAHCJ20260822000001', 'gujarat', 'ahmedabad', 1, 'Ramesh Patel', 34, 'male', 'NORMAL', 'negative', 0, 1, '2026-08-22T10:00:00Z'),
    ('case-002', 'GJAHCJ20260822000002', 'gujarat', 'ahmedabad', 2, 'Suresh Kumar', 42, 'male', 'Suspected_TB_CASE', 'negative', 1, 2, '2026-08-22T10:15:00Z'),
    ('case-003', 'MHPUCJ20260822000001', 'maharashtra', 'pune', 1, 'Anil Sharma', 28, 'male', 'NORMAL', 'negative', 0, 1, '2026-08-22T11:00:00Z'),
    ('case-004', 'MPBHCJ20260822000001', 'madhya_pradesh', 'bhopal', 1, 'Vikas Verma', 39, 'male', 'Suspected_TB_CASE', 'positive', 1, 2, '2026-08-22T11:30:00Z'),
    ('case-005', 'UKDEDJ20260822000001', 'uttarakhand', 'dehradun', 1, 'Pooja Singh', 31, 'female', 'NORMAL', 'negative', 0, 1, '2026-08-22T12:00:00Z')
]
cur1.executemany('INSERT INTO cases VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)', sample_cases)

sample_followups = [
    ('case-002', 'yes', '2026-08-23', 2, '2026-08-23T09:00:00Z'),
    ('case-004', 'yes', '2026-08-23', 2, '2026-08-23T10:30:00Z')
]
cur1.executemany('INSERT INTO follow_ups VALUES (?,?,?,?,?)', sample_followups)

sample_revs = [
    ('rev-001', 'case-001', 1, 'coord-1', 'Initial screening', '2026-08-22T10:00:00Z'),
    ('rev-002', 'case-002', 1, 'coord-1', 'Initial screening', '2026-08-22T10:15:00Z'),
    ('rev-003', 'case-002', 2, 'spm-1', 'Recorded TB diagnosis and ATT initiation', '2026-08-23T09:00:00Z'),
    ('rev-004', 'case-003', 1, 'coord-2', 'Initial screening', '2026-08-22T11:00:00Z'),
    ('rev-005', 'case-004', 1, 'coord-3', 'Initial screening', '2026-08-22T11:30:00Z'),
    ('rev-006', 'case-004', 2, 'spm-2', 'Recorded TB diagnosis and ATT initiation', '2026-08-23T10:30:00Z'),
    ('rev-007', 'case-005', 1, 'coord-4', 'Initial screening', '2026-08-22T12:00:00Z')
]
cur1.executemany('INSERT INTO audit_revisions VALUES (?,?,?,?,?,?)', sample_revs)
conn1.commit()

# Measure source counts
count_cases_before = cur1.execute('SELECT COUNT(*) FROM cases').fetchone()[0]
count_followups_before = cur1.execute('SELECT COUNT(*) FROM follow_ups').fetchone()[0]
count_revs_before = cur1.execute('SELECT COUNT(*) FROM audit_revisions').fetchone()[0]
total_before = count_cases_before + count_followups_before + count_revs_before

print('=== BEFORE BACKUP (STAGING INSTANCE) ===')
print(f'cases row count: {count_cases_before}')
print(f'follow_ups row count: {count_followups_before}')
print(f'audit_revisions row count: {count_revs_before}')
print(f'total rows before: {total_before}')

# Export dump
with open(backup_dump, 'w') as f:
    for line in conn1.iterdump():
        f.write(f'{line}\n')
conn1.close()

dump_size = os.path.getsize(backup_dump)
print(f'Backup dump created: {backup_dump} ({dump_size} bytes)')

# Restore into fresh instance
conn2 = sqlite3.connect(db_restored)
cur2 = conn2.cursor()
with open(backup_dump, 'r') as f:
    cur2.executescript(f.read())
conn2.commit()

# Measure restored counts
count_cases_after = cur2.execute('SELECT COUNT(*) FROM cases').fetchone()[0]
count_followups_after = cur2.execute('SELECT COUNT(*) FROM follow_ups').fetchone()[0]
count_revs_after = cur2.execute('SELECT COUNT(*) FROM audit_revisions').fetchone()[0]
total_after = count_cases_after + count_followups_after + count_revs_after

print('\n=== AFTER RESTORE (FRESH INSTANCE) ===')
print(f'cases row count: {count_cases_after}')
print(f'follow_ups row count: {count_followups_after}')
print(f'audit_revisions row count: {count_revs_after}')
print(f'total rows after: {total_after}')

integrity_match = (
    count_cases_before == count_cases_after and
    count_followups_before == count_followups_after and
    count_revs_before == count_revs_after
)
print(f'\nData Integrity Verified: {integrity_match}')
conn2.close()
