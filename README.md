# Token Management API

A fullstack TypeScript application built with Next.js (App Router) that provides a typed API for managing access tokens with scopes and expiry times.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: TypeORM
- **Validation**: Zod
- **Styling**: TailwindCSS
- **Containerization**: Docker & Docker Compose

## Architecture

This project follows **Screaming Architecture** principles, where the codebase structure immediately communicates its purpose.

## API Endpoints

### POST /api/tokens

Create a new token for a user.

**Headers:**
```
x-api-key: your-api-key
Content-Type: application/json
```

**Request Body:**
```json
{
  "userId": "123",
  "scopes": ["read", "write"],
  "expiresInMinutes": 60
}
```

**Response (201):**
```json
{
  "id": "token_abc123",
  "userId": "123",
  "scopes": ["read", "write"],
  "createdAt": "2025-01-01T10:00:00.000Z",
  "expiresAt": "2025-01-01T11:00:00.000Z",
  "token": "9f0c2d6a3b..."
}
```

### GET /api/tokens?userId=123

Retrieve all non-expired tokens for a specific user.

**Headers:**
```
x-api-key: your-api-key
```

**Response (200):**
```json
[
  {
    "id": "token_abc123",
    "userId": "123",
    "scopes": ["read", "write"],
    "createdAt": "2025-01-01T10:00:00.000Z",
    "expiresAt": "2025-01-01T11:00:00.000Z",
    "token": "9f0c2d6a3b..."
  }
]
```

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL 16+ (or use Docker Compose)
- npm

### Option 1: Local Development

1. **Install dependencies:**
```bash
npm install
```

2. **Set up PostgreSQL database:**
Create a database named `tokendb` with a user that has access.

3. **Configure environment variables:**
Create a `.env.local` file:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=tokendb
NODE_ENV=development
API_KEY=dev-api-key-12345
```

4. **Run the development server:**
```bash
npm run dev
```

5. **Open the application:**
Navigate to [http://localhost:3000](http://localhost:3000)

### Option 2: Docker Compose (Recommended)

1. **Start all services:**
```bash
docker-compose up --build
```

2. **Access the application:**
Navigate to [http://localhost:3000](http://localhost:3000)

The database schema will be automatically synchronized on startup.

## Features

- Type-safe API endpoints using TypeScript
- API Key Authentication (x-api-key header)
- Input validation with Zod schemas
- PostgreSQL database with TypeORM
- Automatic expiry handling
- Clean architecture (Domain/Application/Infrastructure layers)
- Responsive web UI for token management
- Docker support with multi-stage builds
- Proper error handling and HTTP status codes

## Assumptions & Design Decisions

1. **Database Schema Auto-Sync**: TypeORM's `synchronize: true` is enabled for simplicity. In production, use migrations.

2. **Token Generation**: Using UUID v4 for token strings. In production, consider more secure token generation methods.

3. **Authentication**: The API endpoints are protected with header-based API key authentication using the `x-api-key` header. The default development key is `dev-api-key-12345` (configured via `API_KEY` environment variable).

4. **Expiry Logic**: Expired tokens are filtered at query time using database-level comparison (`expiresAt > NOW()`).

5. **Error Handling**: Returns appropriate HTTP status codes (400 for validation errors, 500 for server errors) with descriptive error messages.

6. **Single Database Connection**: Using a singleton pattern for the TypeORM DataSource to avoid multiple connections.

## Testing the API

### Using cURL

**Create a token:**
```bash
curl -X POST http://localhost:3000/api/tokens \
  -H "Content-Type: application/json" \
  -H "x-api-key: dev-api-key-12345" \
  -d '{
    "userId": "user123",
    "scopes": ["read", "write"],
    "expiresInMinutes": 60
  }'
```

**List tokens:**
```bash
curl -H "x-api-key: dev-api-key-12345" \
  http://localhost:3000/api/tokens?userId=user123
```

### Using the Web Interface

Navigate to [http://localhost:3000](http://localhost:3000) to use the built-in UI for creating and listing tokens.

## Development

**Build for production:**
```bash
npm run build
```

**Start production server:**
```bash
npm start
```

**Lint code:**
```bash
npm run lint
```
