# Our Voice, Our Rights - MGNREGA Dashboard

A citizen-facing dashboard showing district-level monthly performance of the MGNREGA (Mahatma Gandhi National Rural Employment Guarantee Act) program for Uttar Pradesh, India.

## 🎯 Features

- **District Performance Metrics**: View person-days generated, wages paid, active projects, and households assigned
- **Interactive Trends**: Visualize performance over time with charts
- **Bilingual Support**: English and Hindi (हिंदी) language toggle
- **Location Detection**: Automatically detect your district using browser geolocation
- **Mobile-First Design**: Responsive layout optimized for all devices
- **PWA Support**: Progressive Web App with offline capabilities
- **Data Freshness**: See when data was last updated

## 🏗️ Architecture

- **Frontend**: React + Vite, Tailwind CSS, Recharts, i18next
- **Backend**: Node.js + Express.js REST API
- **Database**: PostgreSQL
- **Cache**: Redis (optional)
- **Deployment**: Docker + Docker Compose

## 📋 Prerequisites

- Docker and Docker Compose installed
- Node.js 20+ (for local development)
- PostgreSQL 15+ (if running database separately)

## 🚀 Quick Start

### 1. Clone and Setup

```bash
git clone <repository-url>
cd our-voice-our-rights
```

### 2. Configure Environment

Copy the template environment file and update with your values:

```bash
cp env.template .env
```

Note: For local development, the defaults in `env.template` are sufficient. Edit `.env` only if you need custom ports or API keys.

Edit `.env` and set:
- Database credentials
- API keys for data.gov.in (if available)
- Port configurations

### 3. Start with Docker Compose

```bash
docker-compose up --build
```

This will:
- Start PostgreSQL database
- Start Redis cache
- Run database migrations
- Start backend API server
- Build and serve frontend
- Start Nginx reverse proxy

### 4. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:4000
- **API Health Check**: http://localhost:4000/health

## 🔧 Development Setup

### Backend Development

```bash
cd backend
npm install
cp ../.env.example .env

# Run migrations
npm run migrate

# Seed database
npm run seed

# Start development server
npm run dev

# Run ETL manually
npm run etl
```

### Frontend Development

```bash
cd frontend
npm install

# Start development server
npm run dev
```

The frontend will run on http://localhost:3000 with hot-reload enabled.

## 📊 Database Setup

### Manual Migration

```bash
cd backend
npm run migrate
```

### Seed Sample Data

```bash
npm run seed
```

This creates 3 sample districts (Lucknow, Kanpur, Agra) with 12 months of sample metrics.

## 🔄 ETL Process

The ETL (Extract, Transform, Load) job:

1. Fetches data from data.gov.in API every 6 hours
2. Saves JSON snapshots to `data/snapshots/`
3. Updates PostgreSQL database with latest metrics
4. Falls back to last cached snapshot if API is unavailable

### Manual ETL Run

```bash
cd backend
npm run etl
```

## 📁 Project Structure

```
our-voice-our-rights/
├── backend/
│   ├── src/
│   │   ├── routes/          # API route handlers
│   │   ├── scripts/         # ETL, migrations, seeding
│   │   ├── db/              # Database connection
│   │   └── utils/           # Logging, helpers
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API client
│   │   └── i18n.js          # Internationalization
│   ├── Dockerfile
│   └── package.json
├── database/
│   └── migrations/          # SQL migration scripts
├── data/
│   └── snapshots/           # API response snapshots
├── nginx/                   # Nginx configuration
├── docker-compose.yml
├── .env.example
└── README.md
```

## 🌐 API Endpoints

### Districts
- `GET /api/districts` - List all districts
- `GET /api/districts/:id` - Get district details

### Metrics
- `GET /api/metrics/districts/:id/metrics?from=YYYY-MM&to=YYYY-MM` - Get monthly metrics
- `GET /api/metrics/latest` - Get last update timestamp

### Lookup
- `GET /api/lookup?lat=<latitude>&lon=<longitude>` - Find nearest district

### Health
- `GET /health` - Health check endpoint

## 🎨 Frontend Components

- **DistrictSelector**: Dropdown to select district
- **MetricsCards**: Display key performance indicators
- **TrendChart**: Line chart showing performance over time
- **LanguageToggle**: Switch between English and Hindi
- **LocationButton**: Use browser geolocation to find district
- **LastUpdated**: Show data freshness timestamp

## 🛠️ Customization

### Adding New Districts

Update the database:

```sql
INSERT INTO districts (name, state, code, latitude, longitude)
VALUES ('District Name', 'Uttar Pradesh', 'UP-XXX', 26.0000, 80.0000);
```

### Adding Translations

Edit `frontend/src/i18n.js` to add new translation keys.

### Changing Chart Metrics

Modify `frontend/src/components/TrendChart.jsx` to add/remove metrics.

## 🐛 Troubleshooting

### Database Connection Issues

1. Check PostgreSQL is running: `docker ps`
2. Verify DATABASE_URL in `.env`
3. Check logs: `docker-compose logs postgres`

### API Not Fetching Data

1. Verify API keys in `.env`
2. Check ETL logs: `docker-compose logs backend`
3. Check snapshots directory: `ls data/snapshots/`

### Frontend Not Loading

1. Check frontend logs: `docker-compose logs frontend`
2. Verify VITE_API_URL in `.env`
3. Clear browser cache

## 📝 Environment Variables

See `env.template` for all available configuration options. Copy it to `.env` and customize as needed.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Data sourced from [data.gov.in](https://data.gov.in)
- Built for transparency in MGNREGA program performance

## 📞 Support

For issues and questions, please open an issue on GitHub.

---

**Note**: This application uses mock/sample data if the data.gov.in API is not configured. Configure `MGNREGA_RESOURCE_ID` and `DATA_GOV_API_KEY` in `.env` to fetch real data.

