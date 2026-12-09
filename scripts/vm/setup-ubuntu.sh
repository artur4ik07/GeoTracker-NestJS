#!/usr/bin/env bash
# GeoTracker VM setup: Ubuntu Server 24.04, native PostgreSQL 16 + Node.js 24, no Docker.
# Run as root from the deployed tree: sudo bash /opt/geotracker/scripts/vm/setup-ubuntu.sh
# Idempotent: safe to re-run after redeploying the code (keeps .env and the database password).
set -euo pipefail

APP_DIR=/opt/geotracker
APP_USER=geotracker
PG_VERSION=16
NODE_MAJOR=24

fail() { echo "ERROR: $*" >&2; exit 1; }
[[ $EUID -eq 0 ]] || fail "run as root (sudo)"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
[[ "$(cd "$SCRIPT_DIR/../.." && pwd)" == "$APP_DIR" ]] || fail "deploy the project to $APP_DIR first"

echo "== 1/9 packages"
export DEBIAN_FRONTEND=noninteractive
apt-get update -y
apt-get install -y ca-certificates curl gnupg postgresql
[[ -d /etc/postgresql/$PG_VERSION/main ]] || fail "PostgreSQL $PG_VERSION cluster not found"

echo "== 2/9 Node.js $NODE_MAJOR"
if ! command -v node >/dev/null || [[ "$(node -p 'process.versions.node.split(".")[0]')" != "$NODE_MAJOR" ]]; then
  curl -fsSL "https://deb.nodesource.com/setup_${NODE_MAJOR}.x" | bash -
  apt-get install -y nodejs
fi
node -v

echo "== 3/9 service user"
id -u "$APP_USER" >/dev/null 2>&1 || useradd --system --home-dir "$APP_DIR" --shell /usr/sbin/nologin "$APP_USER"

echo "== 4/9 PostgreSQL tuning"
mkdir -p "/etc/postgresql/$PG_VERSION/main/conf.d"
install -m 644 "$APP_DIR/db/postgresql.tuning.conf" "/etc/postgresql/$PG_VERSION/main/conf.d/90-geotracker.conf"
systemctl restart postgresql
echo "shared_buffers = $(cd /tmp && sudo -u postgres psql -Atc 'SHOW shared_buffers')"

echo "== 5/9 .env and database role"
ENV_FILE="$APP_DIR/.env"
if [[ -f "$ENV_FILE" ]] && grep -q '^DB_PASSWORD=.' "$ENV_FILE"; then
  DB_PASSWORD="$(grep -m1 '^DB_PASSWORD=' "$ENV_FILE" | cut -d= -f2-)"
else
  DB_PASSWORD="$(head -c 36 /dev/urandom | base64 | tr -dc 'A-Za-z0-9')"
fi
if [[ ! -f "$ENV_FILE" ]]; then
  (umask 077; cat >"$ENV_FILE" <<ENVEOF
PORT=3443
HOST=0.0.0.0
DB_HOST=localhost
DB_PORT=5432
DB_USER=geotracker
DB_PASSWORD=$DB_PASSWORD
DB_NAME=geotracker
DB_POOL_MAX=10
ENVEOF
  )
fi
chown "$APP_USER:$APP_USER" "$ENV_FILE"
chmod 600 "$ENV_FILE"

cd /tmp
sudo -u postgres psql -v ON_ERROR_STOP=1 -v pw="$DB_PASSWORD" <<'SQL'
SELECT format('CREATE ROLE geotracker LOGIN PASSWORD %L', :'pw')
WHERE NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'geotracker') \gexec
ALTER ROLE geotracker PASSWORD :'pw';
SELECT 'CREATE DATABASE geotracker OWNER geotracker'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'geotracker') \gexec
SQL

echo "== 6/9 schema (db/001_schema.sql; the primary key comes with prepare-volume)"
PGPASSWORD="$DB_PASSWORD" psql -v ON_ERROR_STOP=1 -h localhost -U geotracker -d geotracker -f "$APP_DIR/db/001_schema.sql"

echo "== 7/9 npm ci + build"
chown -R "$APP_USER:$APP_USER" "$APP_DIR"
sudo -H -u "$APP_USER" bash -c "cd '$APP_DIR' && npm ci && npm run build"
[[ -f "$APP_DIR/dist/main.js" ]] || fail "dist/main.js missing after build"

echo "== 8/9 certificate"
if [[ ! -f "$APP_DIR/certs/cert.pem" || "${FORCE_CERT:-0}" == "1" ]]; then
  bash "$SCRIPT_DIR/gen-cert.sh"
else
  echo "certs/cert.pem exists (FORCE_CERT=1 or gen-cert.sh to regenerate)"
fi

echo "== 9/9 systemd unit"
install -m 644 "$SCRIPT_DIR/geotracker.service" /etc/systemd/system/geotracker.service
systemctl daemon-reload
systemctl enable geotracker
systemctl restart geotracker
sleep 3
systemctl is-active geotracker
echo "HTTP status (404 is expected until data is loaded): $(curl -sk -o /dev/null -w '%{http_code}' https://localhost:3443/api/objects/object-00001/location)"
echo "Done. Next: sudo systemctl stop geotracker; cd $APP_DIR; sudo -H -u $APP_USER npm run prepare-volume -- --objects 10000; sudo systemctl start geotracker"