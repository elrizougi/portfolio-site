#!/bin/sh
set -e
POSTGRES_PASSWORD="${POSTGRES_PASSWORD:-123}"
POSTGRES_DB="${POSTGRES_DB:-just-DB}"
PGDATA="${PGDATA:-/var/lib/postgresql/data}"
if [ ! -s "$PGDATA/PG_VERSION" ]; then
  chown -R postgres:postgres "$(dirname "$PGDATA")"
  su-exec postgres initdb -D "$PGDATA"
  echo "listen_addresses='*'" >> "$PGDATA/postgresql.conf"
  echo "host all all 0.0.0.0/0 md5" >> "$PGDATA/pg_hba.conf"
  mkdir -p /run/postgresql
  chown -R postgres:postgres /run/postgresql
  chmod 0755 /run/postgresql
  echo "unix_socket_directories='/run/postgresql'" >> "$PGDATA/postgresql.conf"
fi
su-exec postgres pg_ctl -D "$PGDATA" -o "-p 5432" -w start
export PGPASSWORD="$POSTGRES_PASSWORD"
psql -U postgres -h localhost -p 5432 -c "ALTER USER postgres WITH PASSWORD '$POSTGRES_PASSWORD';" || true
psql -U postgres -h localhost -p 5432 -tc "SELECT 1 FROM pg_database WHERE datname = '$POSTGRES_DB';" | grep -q 1 || psql -U postgres -h localhost -p 5432 -c "CREATE DATABASE \"$POSTGRES_DB\";"
export DATABASE_URL="postgresql://postgres:$POSTGRES_PASSWORD@localhost:5432/$POSTGRES_DB"
if [ "$DO_MIGRATE" = "true" ]; then
  npx drizzle-kit push --config drizzle.config.ts || true
fi
# Initialize admin password (plaintext bootstrap). You can change it later from the UI.
if [ -n "$ADMIN_PASSWORD" ]; then
  psql -U postgres -h localhost -p 5432 -d "$POSTGRES_DB" -c "INSERT INTO admin_settings(key, value) VALUES ('admin_password', '$ADMIN_PASSWORD') ON CONFLICT (key) DO UPDATE SET value='$ADMIN_PASSWORD';" || true
fi
node dist/index.cjs
