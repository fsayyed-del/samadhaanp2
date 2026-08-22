-- ============================================================================
-- Migration: 001_initial_canonical_schema.sql
-- Project: Samadhaan Phase 2: Closed-Settings TB Platform
-- Roles: coordinator ("Prison Coordinator / Peer Volunteer"), spm_me ("SPM / M&E"), administrator, reporting_viewer
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    entra_subject VARCHAR(128) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    display_name VARCHAR(255) NOT NULL,
    role VARCHAR(64) NOT NULL CHECK (role IN ('coordinator', 'spm_me', 'administrator', 'reporting_viewer')),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. User Scope Assignments (State, District, Facility Scope)
CREATE TABLE IF NOT EXISTS user_scope_assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    state_code VARCHAR(32) NOT NULL,
    district_code VARCHAR(64),
    closed_setting_id UUID,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_user_scope_user ON user_scope_assignments(user_id);
CREATE INDEX IF NOT EXISTS idx_user_scope_state ON user_scope_assignments(state_code);

-- 3. Master Data: Closed Settings (Prisons & CCIs)
CREATE TABLE IF NOT EXISTS closed_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    state_code VARCHAR(32) NOT NULL,
    district_code VARCHAR(64) NOT NULL,
    name VARCHAR(255) NOT NULL,
    facility_code VARCHAR(32) NOT NULL,
    facility_type VARCHAR(64) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_closed_settings_state_dist ON closed_settings(state_code, district_code);

-- 4. Screening Sessions
CREATE TABLE IF NOT EXISTS screening_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_date DATE NOT NULL,
    state_code VARCHAR(32) NOT NULL,
    district_code VARCHAR(64) NOT NULL,
    closed_setting_id UUID REFERENCES closed_settings(id),
    coordinator_name VARCHAR(255) NOT NULL,
    device_info JSONB,
    room_setup VARCHAR(128),
    status VARCHAR(32) DEFAULT 'active' CHECK (status IN ('active', 'closed')),
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_screening_sessions_date ON screening_sessions(session_date DESC);
CREATE INDEX IF NOT EXISTS idx_screening_sessions_scope ON screening_sessions(state_code, district_code);

-- 5. Cases (Canonical Header & Phase 1 Screening)
CREATE TABLE IF NOT EXISTS cases (
    case_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    screening_session_id UUID REFERENCES screening_sessions(id),
    closed_setting_id UUID REFERENCES closed_settings(id),
    state_code VARCHAR(32) NOT NULL,
    district_code VARCHAR(64) NOT NULL,
    serial_number INT NOT NULL,
    unique_id VARCHAR(128) NOT NULL,
    
    -- Inmate Identity & Demographics
    inmate_name VARCHAR(255) NOT NULL,
    inmate_type VARCHAR(64) NOT NULL,
    inmate_type_other VARCHAR(255),
    father_husband_name VARCHAR(255),
    date_of_birth DATE,
    age INT NOT NULL CHECK (age >= 0 AND age <= 120),
    sex VARCHAR(16) NOT NULL CHECK (sex IN ('male', 'female', 'tg')),
    contact_number VARCHAR(16),
    contact_skip_reason VARCHAR(64),
    
    -- Address
    address_block_house TEXT,
    address_street TEXT,
    address_city VARCHAR(255) NOT NULL,
    address_country VARCHAR(64) NOT NULL,
    address_state VARCHAR(64),
    address_district VARCHAR(64),
    address_district_other VARCHAR(255),
    address_state_foreign VARCHAR(128),
    address_district_foreign VARCHAR(128),
    address_pin_code VARCHAR(10),
    
    -- Screening Clinical Data
    consent_obtained VARCHAR(8) NOT NULL DEFAULT 'yes' CHECK (consent_obtained IN ('yes', 'no')),
    staff_name VARCHAR(255) NOT NULL,
    screening_date DATE NOT NULL,
    xray_result VARCHAR(64) NOT NULL CHECK (xray_result IN ('Suspected_TB_CASE', 'NORMAL')),
    symptoms_10s TEXT[] NOT NULL DEFAULT '{}',
    tb_past_history VARCHAR(16) NOT NULL CHECK (tb_past_history IN ('yes', 'no')),
    
    -- HIV Status
    hiv_status VARCHAR(32) NOT NULL CHECK (hiv_status IN ('positive', 'negative', 'unknown')),
    art_status_at_referral VARCHAR(32),
    art_number VARCHAR(64),
    
    -- Lifecycle State
    lifecycle_status VARCHAR(64) NOT NULL DEFAULT 'screening_submitted',
    current_phase VARCHAR(32) NOT NULL DEFAULT 'phase1' CHECK (current_phase IN ('phase1', 'phase2', 'closed')),
    followup_required BOOLEAN GENERATED ALWAYS AS (
        xray_result = 'Suspected_TB_CASE' OR 
        (cardinality(symptoms_10s) > 0 AND NOT ('No_Symptomps' = ANY(symptoms_10s)))
    ) STORED,
    
    -- Optimistic Concurrency & Audit
    record_version INT NOT NULL DEFAULT 1,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    created_by UUID REFERENCES users(id),
    updated_by UUID REFERENCES users(id),
    
    remarks TEXT
);

-- Performance Indexes on Cases
CREATE INDEX IF NOT EXISTS idx_cases_state_setting ON cases(state_code, closed_setting_id, current_phase);
CREATE INDEX IF NOT EXISTS idx_cases_unique_id ON cases(unique_id);
CREATE INDEX IF NOT EXISTS idx_cases_updated_at ON cases(updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_cases_followup ON cases(followup_required) WHERE followup_required = TRUE;
CREATE INDEX IF NOT EXISTS idx_cases_inmate_name_trgm ON cases USING gin (inmate_name gin_trgm_ops);

-- 6. X-Ray Studies & Attachments
CREATE TABLE IF NOT EXISTS xray_studies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    case_id UUID REFERENCES cases(case_id) ON DELETE CASCADE,
    screening_session_id UUID REFERENCES screening_sessions(id),
    study_instance_uid VARCHAR(128),
    device_model VARCHAR(128),
    image_quality VARCHAR(32) DEFAULT 'diagnostic',
    captured_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_xray_studies_case ON xray_studies(case_id);

CREATE TABLE IF NOT EXISTS attachments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    case_id UUID REFERENCES cases(case_id) ON DELETE CASCADE,
    xray_study_id UUID REFERENCES xray_studies(id),
    file_type VARCHAR(16) NOT NULL CHECK (file_type IN ('DICOM', 'PDF')),
    mime_type VARCHAR(64) NOT NULL,
    file_size_bytes BIGINT NOT NULL,
    sha256_hash VARCHAR(64) NOT NULL,
    storage_key VARCHAR(512) NOT NULL,
    upload_status VARCHAR(32) DEFAULT 'pending' CHECK (upload_status IN ('pending', 'uploaded', 'quarantined', 'verified')),
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_attachments_case ON attachments(case_id, file_type);

-- 7. Provider-Neutral External X-Ray Analysis Assessments (Optional / Default OFF)
CREATE TABLE IF NOT EXISTS external_xray_assessments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    case_id UUID REFERENCES cases(case_id) ON DELETE CASCADE,
    xray_study_id UUID REFERENCES xray_studies(id),
    analysis_provider VARCHAR(64) DEFAULT 'manual',
    analysis_status VARCHAR(64) DEFAULT 'not_requested',
    analysis_result VARCHAR(100),
    analysis_score NUMERIC(5,4),
    analysis_model_version VARCHAR(64),
    analysis_request_id VARCHAR(128),
    analysis_received_at TIMESTAMPTZ,
    raw_response JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_xray_analysis_case ON external_xray_assessments(case_id);

-- 8. Phase 2 Follow-up Records (Referrals, Sputum, Diagnosis, Treatment & Outcomes)
CREATE TABLE IF NOT EXISTS follow_up_records (
    case_id UUID PRIMARY KEY REFERENCES cases(case_id) ON DELETE CASCADE,
    referral_date DATE,
    referred_facility VARCHAR(128),
    other_facility_name VARCHAR(255),
    
    -- Sputum / Diagnostic Testing
    sputum_sample_id VARCHAR(64),
    sputum_collection_date DATE,
    test_type VARCHAR(64),
    test_result VARCHAR(64),
    test_result_date DATE,
    
    -- Diagnosis
    tb_diagnosed VARCHAR(16) CHECK (tb_diagnosed IS NULL OR tb_diagnosed IN ('yes', 'no', 'unknown')),
    tb_diagnosis_date DATE,
    tb_type VARCHAR(64),
    
    -- Treatment
    att_start_date DATE,
    treatment_regimen VARCHAR(128),
    att_completion_date DATE,
    
    -- Registration
    nikshay_abha_id VARCHAR(64),
    nikshay_registration_date DATE,
    
    -- Structured Outcome
    outcome_status VARCHAR(64),
    outcome_date DATE,
    outcome_details TEXT,
    
    record_version INT NOT NULL DEFAULT 1,
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    updated_by UUID REFERENCES users(id)
);
CREATE INDEX IF NOT EXISTS idx_follow_up_tb_diagnosed ON follow_up_records(tb_diagnosed);
CREATE INDEX IF NOT EXISTS idx_follow_up_outcome ON follow_up_records(outcome_status);

-- 9. Idempotency Keys (Deduplication & Safe Retries)
CREATE TABLE IF NOT EXISTS idempotency_keys (
    idempotency_key VARCHAR(128) PRIMARY KEY,
    actor_id UUID REFERENCES users(id),
    operation_type VARCHAR(64) NOT NULL,
    request_hash VARCHAR(64) NOT NULL,
    response_status INT NOT NULL,
    response_body JSONB NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    expires_at TIMESTAMPTZ NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_idempotency_expiry ON idempotency_keys(expires_at);

-- 10. Immutable Case Revisions & Audit Log
CREATE TABLE IF NOT EXISTS case_revisions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    case_id UUID REFERENCES cases(case_id) ON DELETE CASCADE,
    revision_number INT NOT NULL,
    actor_id UUID REFERENCES users(id),
    source VARCHAR(32) NOT NULL CHECK (source IN ('web_pwa', 'sheet_import', 'system')),
    edit_reason TEXT,
    changed_fields JSONB NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_revisions_case ON case_revisions(case_id, revision_number DESC);

CREATE TABLE IF NOT EXISTS audit_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    actor_id UUID REFERENCES users(id),
    actor_role VARCHAR(64) NOT NULL,
    action VARCHAR(64) NOT NULL,
    entity_type VARCHAR(64) NOT NULL,
    entity_id VARCHAR(128) NOT NULL,
    state_code VARCHAR(32),
    request_id VARCHAR(128),
    metadata JSONB,
    occurred_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_audit_entity ON audit_events(entity_type, entity_id, occurred_at DESC);

-- 11. Durable Sync Outbox (Worker Queues with FOR UPDATE SKIP LOCKED)
CREATE TABLE IF NOT EXISTS sync_outbox (
    job_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    target VARCHAR(64) NOT NULL,
    case_id UUID REFERENCES cases(case_id) ON DELETE CASCADE,
    event_type VARCHAR(64) NOT NULL,
    payload JSONB NOT NULL,
    idempotency_key VARCHAR(128) NOT NULL,
    status VARCHAR(32) DEFAULT 'queued' CHECK (status IN ('queued', 'sending', 'completed', 'failed', 'dead_letter')),
    attempt_count INT DEFAULT 0,
    next_attempt_at TIMESTAMPTZ DEFAULT NOW(),
    lease_owner VARCHAR(128),
    lease_until TIMESTAMPTZ,
    last_error TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_outbox_queue ON sync_outbox(target, status, next_attempt_at) WHERE status IN ('queued', 'failed');

-- 12. Sheet Import Inbox & Staging
CREATE TABLE IF NOT EXISTS sheet_import_batches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    state_code VARCHAR(32) NOT NULL,
    source_sheet_id VARCHAR(128) NOT NULL,
    imported_by UUID REFERENCES users(id),
    batch_checksum VARCHAR(64) NOT NULL,
    total_rows INT NOT NULL,
    status VARCHAR(32) DEFAULT 'pending_approval' CHECK (status IN ('pending_approval', 'approved', 'partially_applied', 'rejected')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sheet_import_rows (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    batch_id UUID REFERENCES sheet_import_batches(id) ON DELETE CASCADE,
    row_index INT NOT NULL,
    unique_id VARCHAR(128),
    case_id UUID,
    raw_payload JSONB NOT NULL,
    parsed_payload JSONB,
    validation_status VARCHAR(32) NOT NULL CHECK (validation_status IN ('valid_new', 'valid_update', 'conflict', 'invalid_schema')),
    conflict_details JSONB,
    applied_status VARCHAR(32) DEFAULT 'unapplied',
    error_message TEXT
);
CREATE INDEX IF NOT EXISTS idx_import_rows_batch ON sheet_import_rows(batch_id, validation_status);
