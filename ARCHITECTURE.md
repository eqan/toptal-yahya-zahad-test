## Architecture Layers

### Domain Layer
- **Purpose**: Core business entities and rules
- **Files**: `token.entity.ts`, `token.types.ts`, `token.validation.ts`
- **Dependencies**: None (pure business logic)
- **Key Principle**: Framework-agnostic, reusable

### Application Layer
- **Purpose**: Orchestrate business logic
- **Files**: `token.service.ts`
- **Dependencies**: Domain interfaces
- **Key Principle**: Use cases and workflows

### Infrastructure Layer
- **Purpose**: External integrations (database, APIs)
- **Files**: `token.repository.ts`, `data-source.ts`
- **Dependencies**: Domain interfaces, TypeORM
- **Key Principle**: Pluggable implementations

### Presentation Layer
- **Purpose**: API routes and UI
- **Files**: `app/api/tokens/route.ts`, `app/page.tsx`
- **Dependencies**: Application layer
- **Key Principle**: Thin layer, delegates to services

## Key Design Decisions

1. **Screaming Architecture**: Project structure immediately reveals its purpose (tokens)
2. **TypeORM**: Enterprise-grade ORM with decorator support
3. **Zod Validation**: Runtime type safety at API boundaries
4. **Repository Pattern**: Abstraction over database operations
5. **Service Layer**: Centralized business logic
6. **Dependency Injection**: Constructor-based (manual, no DI container)
7. **API Key Authentication**: Simple header-based authentication with `x-api-key`


## Tech Stack Summary

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| ORM | TypeORM 0.3 |
| Database | PostgreSQL 16 |
| Validation | Zod 4 |
| Authentication | Header-based API Key |
| Styling | TailwindCSS 4 |
| Containerization | Docker & Docker Compose |
| Runtime | Node.js 20 |

