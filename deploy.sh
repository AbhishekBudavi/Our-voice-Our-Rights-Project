#!/bin/bash

# MGNREGA Dashboard Production Deployment Script
# Usage: ./deploy.sh [domain] [email]

set -e

DOMAIN=${1:-"yourdomain.com"}
EMAIL=${2:-"admin@${DOMAIN}"}
COMPOSE_FILE="docker-compose.prod.yml"
ENV_FILE=".env.production"

echo "🚀 Starting deployment for domain: $DOMAIN"
echo "📧 Contact email: $EMAIL"

# Check if .env.production exists
if [ ! -f "$ENV_FILE" ]; then
    echo "❌ Error: $ENV_FILE not found!"
    echo "💡 Create it from env.template first: cp env.template $ENV_FILE"
    exit 1
fi

# Update domain in nginx config
echo "📝 Updating nginx configuration..."
sed -i "s/YOUR_DOMAIN/$DOMAIN/g" nginx/conf.d/default.conf

# Update VITE_API_URL in .env if needed
if grep -q "VITE_API_URL=http://" "$ENV_FILE"; then
    echo "📝 Updating API URL to use HTTPS..."
    sed -i "s|VITE_API_URL=http://.*|VITE_API_URL=https://$DOMAIN/api|g" "$ENV_FILE"
fi

# Create required directories
echo "📁 Creating required directories..."
mkdir -p certbot/conf certbot/www data/snapshots backend/logs nginx/ssl

# Stop existing containers
echo "🛑 Stopping existing containers..."
docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" down || true

# Build images
echo "🔨 Building Docker images..."
docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" build

# Start database first
echo "🗄️  Starting database..."
docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" up -d postgres redis

# Wait for database to be ready
echo "⏳ Waiting for database to be ready..."
sleep 10

# Run migrations
echo "📊 Running database migrations..."
docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" run --rm backend npm run migrate

# Check if SSL certificate exists
if [ ! -d "certbot/conf/live/$DOMAIN" ]; then
    echo "🔒 Obtaining SSL certificate..."
    echo "⚠️  Make sure your domain points to this server's IP!"
    read -p "Press Enter when DNS is configured..."
    
    docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" run --rm certbot certonly \
        --webroot \
        --webroot-path=/var/www/certbot \
        --email "$EMAIL" \
        --agree-tos \
        --no-eff-email \
        --non-interactive \
        -d "$DOMAIN" || {
        echo "❌ SSL certificate generation failed!"
        echo "💡 Starting with HTTP only. Run SSL setup manually later."
    }
else
    echo "✅ SSL certificate found"
fi

# Start all services
echo "🚀 Starting all services..."
docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" up -d

# Wait a bit for services to start
sleep 5

# Check service status
echo "📊 Service status:"
docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" ps

# Test health endpoint
echo "🏥 Testing health endpoint..."
sleep 3
if curl -f -s "https://$DOMAIN/api/health" > /dev/null 2>&1; then
    echo "✅ HTTPS health check passed!"
elif curl -f -s "http://$DOMAIN/api/health" > /dev/null 2>&1; then
    echo "⚠️  HTTP health check passed (HTTPS may need certificate setup)"
else
    echo "❌ Health check failed. Check logs: docker compose -f $COMPOSE_FILE logs"
fi

echo ""
echo "✅ Deployment complete!"
echo ""
echo "📋 Next steps:"
echo "   1. Visit: https://$DOMAIN"
echo "   2. Check logs: docker compose -f $COMPOSE_FILE --env-file $ENV_FILE logs -f"
echo "   3. Seed database: docker compose -f $COMPOSE_FILE --env-file $ENV_FILE run --rm backend npm run seed-all"
echo ""

