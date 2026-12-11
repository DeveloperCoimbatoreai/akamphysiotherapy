#!/usr/bin/env bash
set -euo pipefail

# Reusable multi-site Hostinger VPS setup script
# Usage: bash scripts/vps-setup-site.sh <project_name> <domain> <port> <ssl_email>
# Example: bash scripts/vps-setup-site.sh akamphysiotherapy akamphysiotherapycentre.in 3045 admin@akamphysiotherapycentre.in

PROJECT_NAME="${1:-}"
DOMAIN="${2:-}"
PORT="${3:-}"
SSL_EMAIL="${4:-}"

if [[ -z "$PROJECT_NAME" || -z "$DOMAIN" || -z "$PORT" || -z "$SSL_EMAIL" ]]; then
  echo "Usage: bash $0 <project_name> <domain> <port> <ssl_email>"
  exit 1
fi

SITE_DIR="/var/www/guna/${PROJECT_NAME}/current"
NGINX_AVAILABLE="/etc/nginx/sites-available/${DOMAIN}"
NGINX_ENABLED="/etc/nginx/sites-enabled/${DOMAIN}"

echo "==> Checking if port ${PORT} is already in use..."
if ss -tulpn | grep -qE ":${PORT}\b"; then
  echo "ERROR: Port ${PORT} is already in use. Pick a different available port."
  ss -tulpn | grep -E ":${PORT}\b"
  exit 1
fi

echo "==> Creating isolated directory: ${SITE_DIR}"
mkdir -p "${SITE_DIR}"

echo "==> Ensuring PM2 & lightweight static server are available..."
if ! command -v pm2 >/dev/null 2>&1; then
  npm install -g pm2
fi

echo "==> Starting isolated static server on 127.0.0.1:${PORT} via PM2 (${PROJECT_NAME})..."
pm2 delete "${PROJECT_NAME}" >/dev/null 2>&1 || true
pm2 serve "${SITE_DIR}" "${PORT}" --name "${PROJECT_NAME}" --host 127.0.0.1
pm2 save

echo "==> Writing isolated Nginx vhost: ${NGINX_AVAILABLE}"
if [[ -f "/etc/letsencrypt/live/${DOMAIN}/fullchain.pem" ]]; then
  cat <<EOF > "${NGINX_AVAILABLE}"
server {
    listen 80;
    listen [::]:80;
    server_name ${DOMAIN} www.${DOMAIN};
    return 301 https://${DOMAIN}\$request_uri;
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name ${DOMAIN} www.${DOMAIN};

    ssl_certificate /etc/letsencrypt/live/${DOMAIN}/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/${DOMAIN}/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:${PORT};
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
EOF
else
  cat <<EOF > "${NGINX_AVAILABLE}"
server {
    listen 80;
    listen [::]:80;
    server_name ${DOMAIN} www.${DOMAIN};

    location / {
        proxy_pass http://127.0.0.1:${PORT};
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
EOF
fi

ln -sf "${NGINX_AVAILABLE}" "${NGINX_ENABLED}"

echo "==> Validating Nginx configuration (safe check before reload)..."
nginx -t
systemctl reload nginx

if [[ ! -f "/etc/letsencrypt/live/${DOMAIN}/fullchain.pem" ]]; then
  echo "==> Issuing SSL certificate via Certbot..."
  if ! command -v certbot >/dev/null 2>&1; then
    apt-get update && apt-get install -y certbot python3-certbot-nginx
  fi
  certbot --nginx -d "${DOMAIN}" -d "www.${DOMAIN}" \
    --non-interactive --agree-tos -m "${SSL_EMAIL}" --redirect
fi

echo "==> Verifying Certbot auto-renewal timer..."
systemctl is-active --quiet certbot.timer && echo "Certbot auto-renewal timer is active."

echo "==> Done! ${DOMAIN} is isolated at ${SITE_DIR} on 127.0.0.1:${PORT}."
