# Project Structure

```
our-voice-our-rights/
│
├── backend/                          # Node.js + Express API
│   ├── src/
│   │   ├── routes/                   # API route handlers
│   │   │   ├── districts.js          # District endpoints
│   │   │   ├── metrics.js            # Metrics endpoints
│   │   │   └── lookup.js             # Geolocation lookup
│   │   ├── scripts/                  # Utility scripts
│   │   │   ├── etl.js                # ETL job to fetch API data
│   │   │   ├── etlScheduler.js       # Cron scheduler for ETL
│   │   │   ├── migrate.js            # Database migrations
│   │   │   └── seed.js               # Seed sample data
│   │   ├── db/                       # Database connection
│   │   │   └── connection.js         # PostgreSQL pool
│   │   ├── utils/                    # Utilities
│   │   │   └── logger.js             # Winston logger
│   │   └── server.js                 # Express server entry point
│   ├── Dockerfile                    # Backend container definition
│   ├── package.json                  # Backend dependencies
│   └── .dockerignore                 # Docker ignore patterns
│
├── frontend/                          # React + Vite application
│   ├── src/
│   │   ├── components/               # React components
│   │   │   ├── DistrictSelector.jsx  # District dropdown
│   │   │   ├── MetricsCards.jsx      # Metrics display cards
│   │   │   ├── TrendChart.jsx        # Performance chart
│   │   │   ├── LanguageToggle.jsx    # EN/HI toggle
│   │   │   ├── LocationButton.jsx    # Geolocation button
│   │   │   └── LastUpdated.jsx        # Data freshness display
│   │   ├── services/                 # API client
│   │   │   └── api.js                # Axios API wrapper
│   │   ├── App.jsx                   # Main app component
│   │   ├── main.jsx                  # React entry point
│   │   ├── index.css                 # Global styles
│   │   └── i18n.js                   # Internationalization config
│   ├── public/                       # Static assets
│   │   ├── logo.svg                  # Application logo
│   │   └── favicon.ico                # Browser favicon
│   ├── Dockerfile                    # Frontend container definition
│   ├── nginx.conf                    # Nginx config for production
│   ├── vite.config.js                # Vite configuration
│   ├── tailwind.config.js            # Tailwind CSS config
│   ├── postcss.config.js             # PostCSS config
│   ├── package.json                  # Frontend dependencies
│   └── .dockerignore                 # Docker ignore patterns
│
├── database/                          # Database migrations
│   └── migrations/
│       ├── 001_create_districts.sql   # Districts table
│       └── 002_create_mgnrega_metrics.sql  # Metrics table
│
├── data/                              # Data directory (gitignored)
│   └── snapshots/                     # API response snapshots
│
├── nginx/                              # Nginx configuration
│   └── nginx.conf                     # Reverse proxy config
│
├── docker-compose.yml                 # Multi-container orchestration
├── Makefile                           # Common commands
├── env.template                       # Environment variables template
├── .gitignore                         # Git ignore patterns
├── README.md                          # Main documentation
├── SETUP.md                           # Setup instructions
└── LICENSE                            # MIT License

```

## Key Files

### Backend Routes
- **GET /api/districts** - List all districts
- **GET /api/districts/:id** - Get district details
- **GET /api/metrics/districts/:id/metrics** - Get monthly metrics
- **GET /api/metrics/latest** - Get last update timestamp
- **GET /api/lookup?lat=&lon=** - Find nearest district
- **GET /health** - Health check

### Database Tables
1. **districts** - District information with coordinates
2. **mgnrega_metrics** - Monthly performance metrics

### Frontend Components
- **DistrictSelector** - Dropdown for district selection
- **MetricsCards** - Display KPIs (person-days, wages, projects, households)
- **TrendChart** - Line chart showing trends over time
- **LanguageToggle** - Switch between English and Hindi
- **LocationButton** - Browser geolocation integration
- **LastUpdated** - Display data freshness

## Technology Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Recharts, i18next
- **Backend**: Node.js 20, Express.js, PostgreSQL, Redis
- **Deployment**: Docker, Docker Compose, Nginx
- **ETL**: node-cron, axios, fs-extra
- **Logging**: Winston

## Data Flow

1. **ETL Process** (runs every 6 hours):
   - Fetches data from data.gov.in API
   - Saves snapshot to `data/snapshots/`
   - Updates PostgreSQL database

2. **API Requests**:
   - Frontend → Backend API → PostgreSQL
   - Caching layer (Redis) for frequently accessed data

3. **User Interaction**:
   - Select district → Fetch metrics → Display charts
   - Use location → Lookup district → Auto-select

