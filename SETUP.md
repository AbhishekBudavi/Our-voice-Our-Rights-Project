# Setup Guide

## Quick Start with Docker

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd our-voice-our-rights
   ```

2. **Create environment file**
   ```bash
   cp env.template .env
   # Edit .env with your configuration (optional for local testing)
   ```

3. **Start all services**
   ```bash
   docker-compose up --build
   ```

   Or use Makefile commands:
   ```bash
   make build    # Build images
   make up       # Start services
   make setup    # Run migrations and seed database
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:4000
   - Health check: http://localhost:4000/health

## Initial Database Setup

After starting the containers, run:

```bash
# Option 1: Using docker-compose
docker-compose exec backend npm run migrate
docker-compose exec backend npm run seed

# Option 2: Using Makefile
make migrate
make seed

# Option 3: Combined
make setup
```

## Development Setup

### Backend Development

```bash
cd backend
npm install
cp ../env.template ../.env
npm run migrate
npm run seed
npm run dev  # Starts with auto-reload
```

### Frontend Development

```bash
cd frontend
npm install
npm run dev  # Starts on http://localhost:3000
```

## Manual ETL Run

To manually trigger data fetch from API:

```bash
docker-compose exec backend npm run etl
```

Or using Makefile:
```bash
make etl
```

## Troubleshooting

### Database Connection Issues

1. Check if PostgreSQL is running:
   ```bash
   docker-compose ps
   ```

2. Check database logs:
   ```bash
   docker-compose logs postgres
   ```

3. Verify DATABASE_URL in .env

### API Not Responding

1. Check backend logs:
   ```bash
   docker-compose logs backend
   ```

2. Verify backend is running:
   ```bash
   curl http://localhost:4000/health
   ```

### Frontend Not Loading

1. Check frontend logs:
   ```bash
   docker-compose logs frontend
   ```

2. Verify API URL in frontend:
   - Check browser console for CORS errors
   - Verify VITE_API_URL in .env

### Port Already in Use

If ports 3000, 4000, or 5432 are already in use, update them in `.env`:

```
PORT=4001
FRONTEND_PORT=3001
DB_PORT=5433
```

## Production Deployment

1. **Update .env** with production values:
   - Set strong database password
   - Configure API keys
   - Update VITE_API_URL to your domain
   - Enable HTTPS in nginx config

2. **Build and deploy**:
   ```bash
   docker-compose -f docker-compose.yml up -d --build
   ```

3. **Run migrations**:
   ```bash
   docker-compose exec backend npm run migrate
   ```

4. **Configure SSL** (optional):
   - Place SSL certificates in `nginx/ssl/`
   - Uncomment HTTPS section in `nginx/nginx.conf`
   - Update `docker-compose.yml` to mount SSL directory

## Data Source Configuration

To use real data from data.gov.in:

1. Get API key from https://data.gov.in
2. Find MGNREGA resource ID
3. Update `.env`:
   ```
   DATA_GOV_API_KEY=your-api-key
   MGNREGA_RESOURCE_ID=your-resource-id
   ```

Without API keys, the system uses sample/seed data.

