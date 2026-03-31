# Rotaract API

REST API for Rotaract club management — handles clubs, members, dues tracking, and authentication.

Built with [NestJS](https://nestjs.com), TypeORM, PostgreSQL, and JWT auth.

## Modules

| Module | Description |
|--------|-------------|
| `clubs` | Club CRUD, M-Pesa payment info, Rotary year config |
| `members` | Member management, status transitions (Active / Alumni / Inactive), dues tracking |
| `auth` | JWT login, token refresh, password change |

## Prerequisites

- Node.js 20+
- PostgreSQL

## Setup

```bash
npm install
```

Create a `.env` file:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=dbpassword
DB_NAME=rotaract

JWT_SECRET=jwt_secret
JWT_EXPIRATION=15m
JWT_REFRESH_SECRET=refresh_secret
JWT_REFRESH_EXPIRATION=7d
```

## Run

```bash
# development (watch mode)
npm run start:dev

# production
npm run start:prod
```

## API Docs

Swagger UI is available at `http://localhost:3000/api/docs` when the app is running.

## Tests

```bash
# unit tests
npm run test

# test coverage
npm run test:cov

# e2e tests
npm run test:e2e
```
