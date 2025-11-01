# Production Deployment Guide

This guide helps you deploy the MGNREGA Dashboard to a VPS (DigitalOcean, Hetzner, AWS EC2, etc.) with HTTPS and Docker Compose.

## 📋 Prerequisites

1. **VPS Requirements:**
   - Ubuntu 20.04+ or Debian 11+
   - Minimum 2GB RAM (4GB+ recommended)
   - 20GB+ disk space
   - Root or sudo access
   - Domain name pointing to your server IP

2. **Domain Setup:**
   - Point your domain's A record to your VPS IP
   - Wait for DNS propagation (can take up to 24 hours)

## 🚀 Quick Deployment Steps

### Step 1: Initial Server Setup

```bash
# SSH into your VPS
ssh root@your-server-ip

# Update system
apt update && apt upgrade -y

# Install required packages
apt install -y curl git docker.io docker-compose-plugin

# Start Docker
systemctl start docker
systemctl enable docker

# Add user to docker group (if not root)
usermod -aG docker $USER
```

### Step 2: Clone Repository

```bash
# Clone your repository
git clone <your-repo-url> /opt/mgnrega
cd /opt/mgnrega

# Or upload files via SCP/FTP
```

### Step 3: Configure Environment

```bash
# Create production .env file
cp env.template .env.production

# Edit with your settings
nano .env.production
```

Required variables in `.env.production`:
```env
# Domain Configuration
DOMAIN=yourdomain.com
EMAIL=your-email@example.com

# Database (CHANGE THESE!)
DB_USER=postgres
DB_PASSWORD=your-strong-password-here
DB_NAME=mgnrega

# Backend
PORT=4000
NODE_ENV=production

# Frontend API URL (use your domain)
VITE_API_URL=https://yourdomain.com/api

# API Keys (optional)
DATA_GOV_API_KEY=your-api-key
MGNREGA_RESOURCE_ID=your-resource-id
```

### Step 4: Obtain SSL Certificate

```bash
# Run initial SSL certificate generation
docker compose -f docker-compose.prod.yml run --rm certbot certonly \
  --webroot \
  --webroot-path=/var/www/certbot \
  --email your-email@example.com \
  --agree-tos \
  --no-eff-email \
  -d yourdomain.com

# Update nginx config with your domain
sed -i 's/YOUR_DOMAIN/yourdomain.com/g' nginx/conf.d/default.conf
```

### Step 5: Initialize Database

```bash
# Run migrations
docker compose -f docker-compose.prod.yml run --rm backend npm run migrate

# Seed database (optional)
docker compose -f docker-compose.prod.yml run --rm backend npm run seed-all
```

### Step 6: Start Application

```bash
# Start all services
docker compose -f docker-compose.prod.yml --env-file .env.production up -d

# Check status
docker compose -f docker-compose.prod.yml ps

# View logs
docker compose -f docker-compose.prod.yml logs -f
```

### Step 7: Verify Deployment

- Visit `https://yourdomain.com`
- Check backend: `https://yourdomain.com/api/health`
- Check SSL: https://www.ssllabs.com/ssltest/

## 🔧 Production Configuration

### Firewall Setup

```bash
# Install UFW
apt install ufw

# Allow SSH, HTTP, HTTPS
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp

# Enable firewall
ufw enable
ufw status
```

### Auto-start on Boot

Create systemd service:

```bash
# Create service file
sudo nano /etc/systemd/system/mgnrega.service
```

Add this content:
```ini
[Unit]
Description=MGNREGA Dashboard
Requires=docker.service
After=docker.service

[Service]
Type=oneshot
RemainAfterExit=yes
WorkingDirectory=/opt/mgnrega
ExecStart=/usr/bin/docker compose -f docker-compose.prod.yml --env-file .env.production up -d
ExecStop=/usr/bin/docker compose -f docker-compose.prod.yml down
TimeoutStartSec=0

[Install]
WantedBy=multi-user.target
```

Enable service:
```bash
systemctl enable mgnrega
systemctl start mgnrega
```

### Backup Database

Create backup script:

```bash
# Create backup directory
mkdir -p /opt/backups

# Create backup script
nano /opt/mgnrega/backup-db.sh
```

Add this content:
```bash
#!/bin/bash
BACKUP_DIR="/opt/backups"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="$BACKUP_DIR/mgnrega_$TIMESTAMP.sql"

docker compose -f docker-compose.prod.yml exec -T postgres pg_dump -U postgres mgnrega > $BACKUP_FILE
gzip $BACKUP_FILE

# Keep only last 7 days of backups
find $BACKUP_DIR -name "mgnrega_*.sql.gz" -mtime +7 -delete

echo "Backup completed: $BACKUP_FILE.gz"
```

Make executable:
```bash
chmod +x /opt/mgnrega/backup-db.sh

# Add to crontab (daily at 2 AM)
crontab -e
# Add this line:
0 2 * * * /opt/mgnrega/backup-db.sh
```

## 🔄 Maintenance Commands

```bash
# View logs
docker compose -f docker-compose.prod.yml logs -f

# Restart services
docker compose -f docker-compose.prod.yml restart

# Update application
git pull
docker compose -f docker-compose.prod.yml build
docker compose -f docker-compose.prod.yml up -d

# Run ETL manually
docker compose -f docker-compose.prod.yml exec backend npm run etl

# Check SSL certificate renewal
docker compose -f docker-compose.prod.yml exec certbot certbot renew --dry-run
```

## 📊 Monitoring

### Health Checks

```bash
# Check all services
docker compose -f docker-compose.prod.yml ps

# Test API
curl https://yourdomain.com/api/health

# Check database
docker compose -f docker-compose.prod.yml exec postgres psql -U postgres -d mgnrega -c "SELECT COUNT(*) FROM districts;"
```

### Resource Usage

```bash
# View resource usage
docker stats

# Disk usage
df -h
docker system df
```

## 🔒 Security Checklist

- [ ] Changed default database password
- [ ] Set strong passwords in .env.production
- [ ] Configured firewall (UFW)
- [ ] SSL certificate installed and working
- [ ] Regular backups configured
- [ ] Updated system packages
- [ ] Limited SSH access
- [ ] Removed unnecessary ports
- [ ] Set up log rotation

## 🆘 Troubleshooting

### SSL Certificate Issues

```bash
# Check certificate
docker compose -f docker-compose.prod.yml exec certbot certbot certificates

# Manually renew
docker compose -f docker-compose.prod.yml run --rm certbot renew
```

### Database Connection Issues

```bash
# Check database logs
docker compose -f docker-compose.prod.yml logs postgres

# Test connection
docker compose -f docker-compose.prod.yml exec backend npm run check-db
```

### Frontend Not Loading

```bash
# Check frontend logs
docker compose -f docker-compose.prod.yml logs frontend

# Rebuild frontend
docker compose -f docker-compose.prod.yml build frontend
docker compose -f docker-compose.prod.yml up -d frontend
```

## 📞 Support

For issues, check:
1. Docker logs: `docker compose -f docker-compose.prod.yml logs`
2. Nginx logs: `docker compose -f docker-compose.prod.yml logs nginx`
3. System logs: `journalctl -u mgnrega`

---

**Note:** Replace `yourdomain.com` with your actual domain name throughout this guide.

