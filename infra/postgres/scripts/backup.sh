#!/usr/bin/env bash
# ============================================================================
# Alliance Field Forms - PostgreSQL Automated Backup Script
# Usage: ./backup.sh [/path/to/backup/dir]
# ============================================================================

set -euo pipefail

BACKUP_DIR="${1:-/var/backups/alliance-forms/postgres}"
TIMESTAMP=$(date -u +"%Y%m%d_%H%M%SZ")
BACKUP_FILE="${BACKUP_DIR}/alliance_field_forms_${TIMESTAMP}.sql.gz"
CHECKSUM_FILE="${BACKUP_FILE}.sha256"
RETENTION_DAYS="${BACKUP_RETENTION_DAYS:-30}"

# Ensure backup directory exists
mkdir -p "${BACKUP_DIR}"

echo "[Postgres Backup] Starting backup at $(date -u)"
echo "[Postgres Backup] Target: ${BACKUP_FILE}"

if [[ -z "${DATABASE_URL:-}" ]]; then
  echo "[Postgres Backup] ERROR: DATABASE_URL environment variable is not set." >&2
  exit 1
fi

# Run pg_dump with custom compressed stream
pg_dump "${DATABASE_URL}" \
  --format=plain \
  --no-owner \
  --no-privileges \
  --clean \
  --if-exists \
  | gzip -9 > "${BACKUP_FILE}"

# Generate SHA256 verification checksum
sha256sum "${BACKUP_FILE}" > "${CHECKSUM_FILE}"

FILESIZE=$(du -h "${BACKUP_FILE}" | cut -f1)
echo "[Postgres Backup] Backup completed successfully. Size: ${FILESIZE}"
echo "[Postgres Backup] Checksum: $(cat "${CHECKSUM_FILE}")"

# Prune old backups past retention threshold
echo "[Postgres Backup] Pruning backups older than ${RETENTION_DAYS} days..."
find "${BACKUP_DIR}" -name "alliance_field_forms_*.sql.gz*" -mtime "+${RETENTION_DAYS}" -delete

echo "[Postgres Backup] Backup process complete."
