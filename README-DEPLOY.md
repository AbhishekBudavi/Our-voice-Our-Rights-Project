# Quick Deployment Guide

## One-Command Deployment

```bash
# 1. Configure environment
cp env.template .env.production
nano .env.production  # Edit with your settings

# 2. Run deployment script
./deploy.sh yourdomain.com your-email@example.com
```

## Manual Deployment

### Step 1: Server Setup

```bash
# Install Docker
curl -fsSL https://get.docker.com | sh
systemctl enable docker
systemctl start docker
```

### Step 2: Clone & Configure

```bash
git clone <repo> /opt/mgnrega
cd /opt/mgnrega
cp env.template .env.production
nano .env.production  # Set DB_PASSWORD, DOMAIN, etc.
```

### Step 3: Deploy

```bash
# Initialize database
docker compose -f docker-compose.prod.yml --env-file .env.production run --rm backend npm run migrate
docker compose -f docker-compose.prod.yml --env-file .env.production run --rm backend npm run seed-all

# Start services
docker compose -f docker-compose.prod.yml --env-file .env.production up -d

# Setup SSL
./setup-ssl.sh yourdomain.com your-email@example.com
```

## Important Files

- `docker-compose.prod.yml` - Production Docker Compose configuration
- `.env.production` - Production environment variables
- `deploy.sh` - Automated deployment script
- `setup-ssl.sh` - SSL certificate setup
- `backup-db.sh` - Database backup script

## Required Environment Variables

```env
DOMAIN=yourdomain.com
EMAIL=your-email@example.com
DB_PASSWORD=strong-password-here
VITE_API_URL=https://yourdomain.com/api
```

## Firewall Setup

```bash
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw enable
```

## Monitoring

```bash
# View logs
docker compose -f docker-compose.prod.yml logs -f

# Check status
docker compose -f docker-compose.prod.yml ps

# Health check
curl https://yourdomain.com/api/health
```

For detailed instructions, see [DEPLOYMENT.md](DEPLOYMENT.md)

