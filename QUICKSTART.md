# Quick Start Guide

## Prerequisites

- Node.js 20+ 
- PostgreSQL 16+ (or Docker)
- npm

## Setup Methods

### Method 1: Docker Compose (Recommended - Zero Config)

1. **Start everything:**
```bash
docker-compose up --build
```

2. **Access the application:**
   - Open http://localhost:3000
   - Database is automatically configured

3. **Stop:**
```bash
docker-compose down
```

### Method 2: Local Development

1. **Install dependencies:**
```bash
npm install
```

2. **Set up PostgreSQL:**
   - Create database: `createdb tokendb`
   - Or use existing PostgreSQL instance

3. **Configure environment:**
```bash
cp .env.example .env.local
# Edit .env.local with your database credentials and API key
```

4. **Start development server:**
```bash
npm run dev
```

5. **Open application:**
   - Navigate to http://localhost:3000

## Testing the API

### Using the Web UI
1. Open http://localhost:3000
2. Enter your API key (default: `dev-api-key-12345`)
3. Fill in the "Create Token" form
4. Use the "List Tokens" section to view tokens

### Using cURL

**Create token:**
```bash
curl -X POST http://localhost:3000/api/tokens \
  -H "Content-Type: application/json" \
  -H "x-api-key: dev-api-key-12345" \
  -d '{"userId": "123", "scopes": ["read", "write"], "expiresInMinutes": 60}'
```

**List tokens:**
```bash
curl -H "x-api-key: dev-api-key-12345" \
  http://localhost:3000/api/tokens?userId=123
```

## Build for Production

```bash
npm run build
npm start
```

## Architecture

This project follows **Screaming Architecture**:
- Feature-based organization
- Clear separation: Domain → Application → Infrastructure
- Framework-agnostic business logic

See `ARCHITECTURE.md` for detailed information.

## Documentation

- `README.md` - Full project documentation
- `API_TESTING.md` - Comprehensive API testing guide
- `ARCHITECTURE.md` - Architecture details
- `.env.example` - Environment configuration

## Common Issues

### "Cannot connect to database"
- Ensure PostgreSQL is running
- Check `.env.local` credentials
- Default: `localhost:5432`, user: `postgres`, db: `tokendb`

### "Port 3000 already in use"
- Stop other Next.js instances
- Or change port: `npm run dev -- -p 3001`

### TypeORM sync issues
- The app uses `synchronize: true` (dev only)
- Schema automatically syncs on startup
- In production, use migrations

