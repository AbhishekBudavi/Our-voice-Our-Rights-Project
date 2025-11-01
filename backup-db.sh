#!/bin/bash

# Database Backup Script
# Usage: ./backup-db.sh

set -e

BACKUP_DIR="${BACKUP_DIR:-/opt/backups/mgnrega}"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="$BACKUP_DIR/mgnrega_$TIMESTAMP.sql"
COMPOSE_FILE="docker-compose.prod.yml"
ENV_FILE=".env.production"

# Create backup directory
mkdir -p "$BACKUP_DIR"

echo "📦 Starting database backup..."

# Export database
docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" exec -T postgres \
    pg_dump -U postgres mgnrega > "$BACKUP_FILE"

# Compress backup
gzip "$BACKUP_FILE"
BACKUP_FILE="${BACKUP_FILE}.gz"

echo "✅ Backup completed: $BACKUP_FILE"

# Keep only last 30 days of backups
echo "🧹 Cleaning old backups (keeping last 30 days)..."
find "$BACKUP_DIR" -name "mgnrega_*.sql.gz" -mtime +30 -delete

# List recent backups
echo ""
echo "📋 Recent backups:"
ls -lh "$BACKUP_DIR" | tail -n 5

# Optional: Upload to remote storage (S3, etc.)
# Uncomment and configure as needed
# aws s3 cp "$BACKUP_FILE" s3://your-bucket/backups/

echo "✅ Backup process complete!"

