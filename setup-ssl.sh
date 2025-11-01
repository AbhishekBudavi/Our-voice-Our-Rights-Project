#!/bin/bash

# SSL Certificate Setup Script
# Usage: ./setup-ssl.sh [domain] [email]

set -e

DOMAIN=${1:-"yourdomain.com"}
EMAIL=${2:-"admin@${DOMAIN}"}
COMPOSE_FILE="docker-compose.prod.yml"

echo "🔒 Setting up SSL certificate for: $DOMAIN"
echo "📧 Contact email: $EMAIL"

# Check if domain points to this server
echo "🔍 Checking DNS..."
SERVER_IP=$(curl -s ifconfig.me || curl -s ipinfo.io/ip)
DOMAIN_IP=$(dig +short $DOMAIN | tail -n1)

if [ "$DOMAIN_IP" != "$SERVER_IP" ]; then
    echo "⚠️  Warning: Domain $DOMAIN may not point to this server ($SERVER_IP)"
    echo "   Domain resolves to: $DOMAIN_IP"
    read -p "Continue anyway? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# Create certbot directories
mkdir -p certbot/conf certbot/www

# Ensure nginx is running on port 80 for verification
echo "🚀 Starting temporary HTTP server..."
docker compose -f "$COMPOSE_FILE" up -d nginx || true

# Obtain certificate
echo "📜 Obtaining SSL certificate..."
docker compose -f "$COMPOSE_FILE" run --rm certbot certonly \
    --webroot \
    --webroot-path=/var/www/certbot \
    --email "$EMAIL" \
    --agree-tos \
    --no-eff-email \
    --non-interactive \
    -d "$DOMAIN"

# Update nginx config
echo "📝 Updating nginx configuration..."
sed -i "s/YOUR_DOMAIN/$DOMAIN/g" nginx/conf.d/default.conf

# Restart nginx
echo "🔄 Restarting nginx..."
docker compose -f "$COMPOSE_FILE" restart nginx

echo ""
echo "✅ SSL certificate installed!"
echo "🌐 Visit: https://$DOMAIN"
echo ""

