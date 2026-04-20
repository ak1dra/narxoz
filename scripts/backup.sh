#!/bin/bash
# SQLite backup script — safe even while the app is running
# Usage: ./scripts/backup.sh
# Cron:  0 3 * * * /path/to/project/scripts/backup.sh

set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
DB_FILE="$PROJECT_DIR/dev.db"
BACKUP_DIR="$PROJECT_DIR/backups"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="$BACKUP_DIR/backup_${TIMESTAMP}.db"
MAX_BACKUPS=30

# Create backup directory
mkdir -p "$BACKUP_DIR"

# Check DB exists
if [ ! -f "$DB_FILE" ]; then
  echo "ERROR: Database file not found: $DB_FILE"
  exit 1
fi

# Use SQLite .backup command (safe, handles WAL mode)
sqlite3 "$DB_FILE" ".backup '$BACKUP_FILE'"

# Compress
gzip "$BACKUP_FILE"

echo "OK: Backup created — ${BACKUP_FILE}.gz ($(du -h "${BACKUP_FILE}.gz" | cut -f1))"

# Rotate old backups — keep last N
BACKUP_COUNT=$(ls -1 "$BACKUP_DIR"/backup_*.db.gz 2>/dev/null | wc -l)
if [ "$BACKUP_COUNT" -gt "$MAX_BACKUPS" ]; then
  REMOVE_COUNT=$((BACKUP_COUNT - MAX_BACKUPS))
  ls -1t "$BACKUP_DIR"/backup_*.db.gz | tail -n "$REMOVE_COUNT" | xargs rm -f
  echo "Rotated: removed $REMOVE_COUNT old backup(s)"
fi
