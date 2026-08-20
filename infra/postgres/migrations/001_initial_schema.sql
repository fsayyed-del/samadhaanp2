-- ============================================================================
-- Migration 001: Identities & RBAC Roles
-- ============================================================================

CREATE TYPE user_role AS ENUM (
  'enumerator',
  'supervisor',
  'administrator',
  'reporting_viewer'
);

CREATE TABLE IF NOT EXISTS identities (
  user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  role user_role NOT NULL DEFAULT 'enumerator',
  art_centre_id VARCHAR(100),
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- Migration 002: Versioned Form Schemas (Immutable)
-- ============================================================================

CREATE TABLE IF NOT EXISTS form_definitions (
  form_id VARCHAR(100) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS form_versions (
  form_id VARCHAR(100) NOT NULL REFERENCES form_definitions(form_id),
  version VARCHAR(50) NOT NULL,
  definition JSONB NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'published',
  published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (form_id, version)
);

-- ============================================================================
-- Migration 003: Versioned Lookup Datasets (Immutable)
-- ============================================================================

CREATE TABLE IF NOT EXISTS lookup_datasets (
  dataset_id VARCHAR(100) NOT NULL,
  version VARCHAR(50) NOT NULL,
  data JSONB NOT NULL,
  published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (dataset_id, version)
);

-- ============================================================================
-- Migration 004: Canonical Submissions & Normalized Answers
-- ============================================================================

CREATE TABLE IF NOT EXISTS submissions (
  submission_id UUID PRIMARY KEY,
  form_id VARCHAR(100) NOT NULL,
  form_version VARCHAR(50) NOT NULL,
  lookup_dataset_version VARCHAR(50) NOT NULL,
  user_id VARCHAR(100) NOT NULL,
  client_submitted_at TIMESTAMPTZ NOT NULL,
  server_accepted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  device_metadata JSONB,
  FOREIGN KEY (form_id, form_version) REFERENCES form_versions(form_id, version)
);

CREATE TABLE IF NOT EXISTS submission_answers (
  answer_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id UUID NOT NULL REFERENCES submissions(submission_id) ON DELETE RESTRICT,
  question_id VARCHAR(100) NOT NULL,
  answer_json JSONB NOT NULL,
  other_specify_text TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_submission_answers_sub_id ON submission_answers(submission_id);
CREATE INDEX idx_submission_answers_q_id ON submission_answers(question_id);

-- ============================================================================
-- Migration 005: Idempotency Protection
-- ============================================================================

CREATE TABLE IF NOT EXISTS idempotency_records (
  user_id VARCHAR(100) NOT NULL,
  idempotency_key UUID NOT NULL,
  submission_id UUID NOT NULL REFERENCES submissions(submission_id) ON DELETE RESTRICT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, idempotency_key)
);

-- ============================================================================
-- Migration 006: Transactional Outbox (Google Sheets Export Jobs)
-- ============================================================================

CREATE TYPE export_status AS ENUM (
  'pending',
  'processing',
  'completed',
  'failed_retryable',
  'dead_letter'
);

CREATE TABLE IF NOT EXISTS export_jobs (
  job_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id UUID NOT NULL REFERENCES submissions(submission_id) ON DELETE RESTRICT,
  status export_status NOT NULL DEFAULT 'pending',
  attempts INT NOT NULL DEFAULT 0,
  max_attempts INT NOT NULL DEFAULT 10,
  last_attempt_at TIMESTAMPTZ,
  next_retry_at TIMESTAMPTZ DEFAULT NOW(),
  error_message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_export_jobs_pending ON export_jobs(status, next_retry_at)
WHERE status IN ('pending', 'failed_retryable');

-- ============================================================================
-- Migration 007: Immutable Audit Events
-- ============================================================================

CREATE TABLE IF NOT EXISTS audit_events (
  audit_event_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  actor_type VARCHAR(50) NOT NULL,
  actor_id VARCHAR(100) NOT NULL,
  action VARCHAR(100) NOT NULL,
  resource_type VARCHAR(100) NOT NULL,
  resource_id VARCHAR(100) NOT NULL,
  result VARCHAR(20) NOT NULL,
  request_id VARCHAR(100),
  ip_or_safe_network_context VARCHAR(100),
  metadata JSONB
);

CREATE INDEX idx_audit_events_occurred_at ON audit_events(occurred_at DESC);
CREATE INDEX idx_audit_events_resource ON audit_events(resource_type, resource_id);
