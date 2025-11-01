# Quick Start Guide

## 🚀 Get Running in 3 Steps

### 1. Clone and Setup
```bash
git clone <repository-url>
cd our-voice-our-rights
cp env.template .env  # Optional: only if you need custom config
```

### 2. Start with Docker
```bash
docker-compose up --build
```

Wait for all services to start (PostgreSQL, Redis, Backend, Frontend).

### 3. Initialize Database
In a new terminal:
```bash
# Run migrations
docker-compose exec backend npm run migrate

# Seed sample data
docker-compose exec backend npm run seed
```

### ✅ Done!

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:4000
- **Health Check**: http://localhost:4000/health

## 📱 Using the Application

1. **Select a District**: Choose from the dropdown (Lucknow, Kanpur, or Agra)
2. **View Metrics**: See person-days, wages paid, active projects, and households
3. **Check Trends**: Scroll down to see the performance chart
4. **Use Your Location**: Click "Use My Location" to auto-detect your district
5. **Switch Language**: Toggle between English and Hindi (हिंदी)

## 🔧 Common Commands

```bash
# View logs
docker-compose logs -f

# Restart services
docker-compose restart

# Stop everything
docker-compose down

# Clean everything (removes data)
docker-compose down -v
```

## 🐛 Troubleshooting

**Port already in use?**
- Edit `.env` and change `PORT`, `FRONTEND_PORT`, or `DB_PORT`

**Database connection error?**
- Wait a few seconds for PostgreSQL to fully start
- Check: `docker-compose ps` - all services should be "Up"

**Frontend shows "Error loading data"?**
- Check backend logs: `docker-compose logs backend`
- Verify backend is running: `curl http://localhost:4000/health`

**Need fresh data?**
- Run ETL: `docker-compose exec backend npm run etl`
- Re-seed: `docker-compose exec backend npm run seed`

For more details, see [SETUP.md](SETUP.md) and [README.md](README.md).

