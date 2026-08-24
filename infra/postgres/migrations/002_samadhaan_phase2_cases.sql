-- ============================================================================
-- Migration 002: Samadhaan Phase 2 Schema (Cases, Follow-ups, Audit & Idempotency)
-- ============================================================================

CREATE TABLE IF NOT EXISTS cases (
  case_id UUID PRIMARY KEY,
  screening_session_id UUID,
  closed_setting_id UUID,
  state_code VARCHAR(50) NOT NULL,
  district_code VARCHAR(50) NOT NULL,
  serial_number INT NOT NULL,
  unique_id VARCHAR(100) UNIQUE NOT NULL,

  -- Inmate Demographics & Address
  inmate_name VARCHAR(255) NOT NULL,
  inmate_type VARCHAR(100) NOT NULL,
  inmate_type_other TEXT,
  father_husband_name VARCHAR(255) NOT NULL,
  date_of_birth DATE,
  age INT NOT NULL,
  sex VARCHAR(20) NOT NULL,
  contact_number VARCHAR(50),
  contact_skip_reason VARCHAR(100),

  address_block_house VARCHAR(255),
  address_street VARCHAR(255),
  address_city VARCHAR(100) NOT NULL,
  address_country VARCHAR(100) NOT NULL DEFAULT 'india',
  address_state VARCHAR(100),
  address_district VARCHAR(100),
  address_district_other VARCHAR(100),
  address_state_foreign VARCHAR(100),
  address_district_foreign VARCHAR(100),
  address_pin_code VARCHAR(20),

  -- Clinical Screening Findings
  consent_obtained VARCHAR(10) NOT NULL DEFAULT 'yes',
  staff_name VARCHAR(255) NOT NULL,
  screening_date DATE NOT NULL,
  xray_result VARCHAR(50) NOT NULL,
  symptoms_10s JSONB NOT NULL DEFAULT '[]'::jsonb,
  tb_past_history VARCHAR(10) NOT NULL DEFAULT 'no',

  -- HIV Status
  hiv_status VARCHAR(20) NOT NULL DEFAULT 'unknown',
  art_status_at_referral VARCHAR(100),
  art_number VARCHAR(100),

  -- Lifecycle & Phase Management
  followup_required BOOLEAN NOT NULL DEFAULT false,
  lifecycle_status VARCHAR(50) NOT NULL DEFAULT 'screening_submitted',
  current_phase VARCHAR(20) NOT NULL DEFAULT 'phase1',
  record_version INT NOT NULL DEFAULT 1,

  -- Audit Metadata
  created_by VARCHAR(100) NOT NULL,
  updated_by VARCHAR(100) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  remarks TEXT,
  xray_metadata JSONB
);

CREATE INDEX IF NOT EXISTS idx_cases_state_district ON cases(state_code, district_code);
CREATE INDEX IF NOT EXISTS idx_cases_screening_date ON cases(screening_date DESC);
CREATE INDEX IF NOT EXISTS idx_cases_unique_id ON cases(unique_id);
CREATE INDEX IF NOT EXISTS idx_cases_current_phase ON cases(current_phase);
CREATE INDEX IF NOT EXISTS idx_cases_followup_req ON cases(followup_required) WHERE followup_required = true;

-- ============================================================================
-- Follow-up Clinical Tracking (Phase 2)
-- ============================================================================

CREATE TABLE IF NOT EXISTS follow_ups (
  case_id UUID PRIMARY KEY REFERENCES cases(case_id) ON DELETE RESTRICT,
  referral_date DATE,
  referred_facility VARCHAR(100),
  other_facility_name TEXT,
  sputum_sample_id VARCHAR(100),
  sputum_collection_date DATE,
  test_type VARCHAR(100),
  test_result VARCHAR(100),
  test_result_date DATE,
  tb_diagnosed VARCHAR(20),
  tb_diagnosis_date DATE,
  tb_type VARCHAR(100),
  att_start_date DATE,
  treatment_regimen VARCHAR(100),
  att_completion_date DATE,
  nikshay_abha_id VARCHAR(100),
  nikshay_registration_date DATE,
  outcome_status VARCHAR(100),
  outcome_date DATE,
  outcome_details TEXT,
  record_version INT NOT NULL DEFAULT 1,
  updated_by VARCHAR(100) NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_followups_sputum_date ON follow_ups(sputum_collection_date);
CREATE INDEX IF NOT EXISTS idx_followups_tb_diagnosed ON follow_ups(tb_diagnosed);
CREATE INDEX IF NOT EXISTS idx_followups_outcome ON follow_ups(outcome_status);

-- ============================================================================
-- Immutable Audit Revisions (Tamper-evident trail)
-- ============================================================================

CREATE TABLE IF NOT EXISTS audit_revisions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id UUID NOT NULL REFERENCES cases(case_id) ON DELETE RESTRICT,
  revision_number INT NOT NULL,
  actor_id VARCHAR(100) NOT NULL,
  actor_name VARCHAR(255),
  source VARCHAR(50) NOT NULL DEFAULT 'web_pwa',
  edit_reason TEXT NOT NULL,
  changed_fields JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(case_id, revision_number)
);

CREATE INDEX IF NOT EXISTS idx_audit_revs_case ON audit_revisions(case_id, revision_number DESC);

-- ============================================================================
-- Transactional Idempotency Control
-- ============================================================================

CREATE TABLE IF NOT EXISTS idempotency_keys (
  user_id VARCHAR(100) NOT NULL,
  idempotency_key VARCHAR(255) NOT NULL,
  case_id UUID NOT NULL REFERENCES cases(case_id) ON DELETE RESTRICT,
  request_hash VARCHAR(64) NOT NULL,
  response_status INT NOT NULL,
  response_body JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, idempotency_key)
);

CREATE INDEX IF NOT EXISTS idx_idempotency_case ON idempotency_keys(case_id);
