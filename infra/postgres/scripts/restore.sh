#!/usr/bin/env bash
# ============================================================================
# Alliance Field Forms - PostgreSQL Restore Script
# Usage: ./restore.sh /path/to/backup_file.sql.gz
# ============================================================================

set -euo pipefail

if [[ $# -lt 1 ]]; then
  echo "Usage: $0 <path_to_backup_file.sql.gz>" >&2
  exit 1
fi

BACKUP_FILE="$1"
CHECKSUM_FILE="${BACKUP_FILE}.sha256"

if [[ ! -f "${BACKUP_FILE}" ]]; then
  echo "[Postgres Restore] ERROR: File not found: ${BACKUP_FILE}" >&2
  exit 1
fi

if [[ -z "${DATABASE_URL:-}" ]]; then
  echo "[Postgres Restore] ERROR: DATABASE_URL environment variable is not set." >&2
  exit 1
fi

# Verify SHA256 checksum if checksum file exists
if [[ -f "${CHECKSUM_FILE}" ]]; then
  echo "[Postgres Restore] Verifying SHA256 checksum..."
  sha256sum -c "${CHECKSUM_FILE}"
else
  echo "[Postgres Restore] WARNING: Checksum file not found, proceeding with caution."
fi

echo "[Postgres Restore] Restoring database from ${BACKUP_FILE} into ${DATABASE_URL%%@*}@..."
read -p "Are you sure you want to overwrite database data? (Type 'RESTORE' to confirm): " -r CONFIRM
if [[ "${CONFIRM}" != "RESTORE" ]]; then
  echo "[Postgres Restore] Operation aborted by user."
  exit 0
fi

# Decompress and execute SQL in transaction
gunzip -c "${BACKUP_FILE}" | psql "${DATABASE_URL}" --single-transaction --set ON_ERROR_STOP=on

echo "[Postgres Restore] Database restore completed successfully."
