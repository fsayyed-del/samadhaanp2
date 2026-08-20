#!/usr/bin/env bash
# ============================================================================
# Alliance Field Forms - PostgreSQL Migration Runner
# Usage: ./init.sh
# ============================================================================

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MIGRATIONS_DIR="${SCRIPT_DIR}/../migrations"

if [[ -z "${DATABASE_URL:-}" ]]; then
  echo "[Postgres Init] ERROR: DATABASE_URL environment variable is not set." >&2
  exit 1
fi

echo "[Postgres Init] Connecting to PostgreSQL and executing migrations from ${MIGRATIONS_DIR}..."

for migration_file in "${MIGRATIONS_DIR}"/*.sql; do
  if [[ -f "${migration_file}" ]]; then
    echo "[Postgres Init] Applying $(basename "${migration_file}")..."
    psql "${DATABASE_URL}" --single-transaction --set ON_ERROR_STOP=on -f "${migration_file}"
  fi
done

echo "[Postgres Init] All migrations successfully applied."
