#!/usr/bin/env bash
# Self-signed certificate for the API. Usage: sudo bash scripts/vm/gen-cert.sh [extra host or IP ...]
# SAN = localhost, 127.0.0.1, every IPv4 of the VM and the extra arguments. JMeter must use one of them.
set -euo pipefail

APP_DIR=/opt/geotracker
APP_USER=geotracker

if [[ $EUID -ne 0 ]]; then echo "Run as root (sudo)." >&2; exit 1; fi

hosts=(localhost 127.0.0.1)
for ip in $(hostname -I 2>/dev/null || true); do
  [[ "$ip" =~ ^[0-9.]+$ ]] && hosts+=("$ip")
done
hosts+=("$@")

sudo -H -u "$APP_USER" node "$APP_DIR/scripts/gen-cert.cjs" "${hosts[@]}"
chmod 600 "$APP_DIR/certs/key.pem"
chmod 644 "$APP_DIR/certs/cert.pem"
systemctl try-restart geotracker 2>/dev/null || true