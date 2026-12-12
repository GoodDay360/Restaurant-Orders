# Restaurant Orders — Backend

NestJS 11 REST API with Prisma and PostgreSQL for the Restaurant Orders app.
It serves staff accounts, menu items, tables, orders and the tax/discount
settings.

See the [root README](../README.md) for the whole project and
[docs/api.md](../docs/api.md) for the endpoint contract.

## Stack

- NestJS 11 (TypeScript)
- Prisma 6 + PostgreSQL 16 (Docker)
- `class-validator` DTOs and a global `ValidationPipe`
- bcrypt password hashing
- Jest + Supertest

## Run it

Start the database from the repository root:

```bash
docker compose up -d db
```

Then:

```bash
cp .env.example .env
npm install
npm run db:migrate     # create the tables
npm run db:seed        # demo users, tables, menu items, settings
npm run start:dev      # http://localhost:3000/api
```

Check it with `curl http://localhost:3000/api` → `Hello World!`.

## Environment variables

| Name | Purpose | Example |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://restaurant:restaurant_dev@localhost:5433/restaurant_orders?schema=public` |
| `PORT` | API port | `3000` |
| `FRONTEND_ORIGIN` | Allowed CORS origin(s), comma-separated | `http://localhost:5173` |

`.env` is gitignored. Copy `backend/.env.example` and `/.env.example` (root,
used by Docker Compose) to get started.

## Commands

| Command | What it does |
|---|---|
| `npm run start:dev` | Nest in watch mode |
| `npm run build` | Compile to `dist/` |
| `npm run db:migrate` | Create/apply a Prisma migration |
| `npm run db:seed` | Insert the demo data (safe to re-run) |
| `npm run db:studio` | Open Prisma Studio |
| `npm test` | Unit tests |
| `npm run test:e2e` | e2e tests |
| `npm run lint` | ESLint |

## Modules

| Resource | Endpoints |
|---|---|
| `/api/users` | GET list (role filter), GET one, POST, PATCH, DELETE |
| `/api/menu-items` | GET list (search, category, availability), GET one, POST, PATCH, DELETE |
| `/api/tables` | GET list, GET one, POST, PATCH, DELETE |
| `/api/orders` | GET list (status/table/waiter), GET one, POST with lines, PATCH, PATCH status, DELETE |
| `/api/settings` | GET, PATCH (single row) |

All list endpoints are paginated (`?page=&limit=`), and every error uses the
same `{ statusCode, message, error }` JSON shape. Order status changes are
checked against the state machine in `src/orders/orders.service.ts`.

## Database

- Schema: `prisma/schema.prisma`
- Migration: `prisma/migrations/`
- Seed: `prisma/seed.ts` (3 staff, 6 tables, 12 menu items, settings)

| Role | Email | Password |
|---|---|---|
| Waiter | waiter@test.com | waiter123 |
| Kitchen | kitchen@test.com | kitchen123 |
| Manager | manager@test.com | manager123 |

Passwords are stored as bcrypt hashes and are never returned by the API.

## Current limits

- No authentication or role guards yet; those arrive in M3.
- Swagger is planned for M4.
- The frontend still reads mock JSON and will call this API from M3.
