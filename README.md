# Restaurant Orders

A full-stack restaurant ordering app for small restaurants. Waiters take orders
on a tablet, the kitchen sees the queue and marks dishes ready, and a manager
maintains the menu, staff and settings.

- **Frontend:** Vue 3 + TypeScript + Vite, Vue Router, Pinia, Vuetify, Tailwind
- **Backend:** NestJS 11 + Prisma
- **Database:** PostgreSQL 16 (Docker)
- **Docs:** [API contract](docs/api.md) · [ERD](docs/erd.md) · [Spec](docs/SPEC.md) · [Milestones](MILESTONES.md)

> **Status:** M0 (proposal) and M1 (frontend prototype) are done. The M2 backend
> exists and passes its endpoint checks. The frontend still uses mock JSON; it
> will call the real API in M3, when authentication and guards are added. The
> manager page (menu, staff, settings) is a mock-data prototype for now.

## Demo (frontend prototype, mock data)

- https://restaurant-orders.pages.dev/login
- https://restaurant-orders.pages.dev/order
- https://restaurant-orders.pages.dev/orderqueue
- https://restaurant-orders.pages.dev/manager

## Screens

| Screen | Route | What it does |
|---|---|---|
| Login | `/login` | Email + password validation, sends each role to its page |
| Order | `/order` | Menu grid, server-style search, Khmer category filter dialog, item detail popup, cart with amounts, note, tax, discount and totals |
| Item detail | `/order-items/:id` | Direct-link detail page (the menu uses a popup instead) |
| Kitchen queue | `/orderqueue` | One order at a time, "Ready Order x1", empty/loading/error states |
| Manager | `/manager` | Tabs for menu availability, add-item/add-staff dialogs, staff list and default settings (mock data) |

Wireframes: [docs/wireframes](docs/wireframes).

## Roles

- **WAITER** — browse/search the menu, build an order, send it to the kitchen.
- **KITCHEN** — see the queue and mark dishes ready.
- **MANAGER** — add/hide menu items, list and add staff, and edit default settings
  on the manager page (mock data for now).

## Architecture

```
Browser
  Vue 3 SPA (Vite, Pinia, Vue Router)
        |
        | HTTP JSON  (M3; today the frontend reads public/mocks/*.json)
        v
NestJS 11 API  (/api)
  Controller -> Service -> Prisma
        |
        v
PostgreSQL 16 (Docker, port 5433 on the host)
```

- Every feature is one Nest module with a controller, a service and DTOs:
  `users`, `menu-items`, `tables`, `orders`, `settings`.
- Prisma owns the schema, migrations and seed data.
- Validation is global (`ValidationPipe` + `class-validator`), and Prisma
  errors are converted to the same `{ statusCode, message, error }` JSON shape.

## Repository layout

```
frontend/            Vue 3 app (Vite)
backend/             NestJS app
  prisma/            schema, migrations, seed.ts
  src/               one folder per resource + prisma/ + common/
docs/                SPEC, API contract, ERD, wireframes
docker-compose.yml   PostgreSQL for development
PROPOSAL.md          M0 proposal
MILESTONES.md        M0–M2 design answers
AI_LOG.md            record of AI-assisted work
```

## How the app works

1. **Login.** The user enters an email and password. The frontend validates the
   form, finds the staff account and routes the user by role.
2. **Take an order (waiter).**
   - Menu items load from the menu list (mock JSON today; `GET /api/menu-items`
     after M3).
   - Search matches name, id or price and is debounced; the filter dialog picks
     a Khmer category (`សម្ល`, `ម្ហូបស្ងួត`, `ហឹរ`, `ឆា`, `ចំហុយ`, `ភេសជ្ជៈ`).
     Both are kept in the URL (`?search=`, `?category=`).
   - Clicking an item opens a popup instead of a new page; Add sends it to the
     cart. Adding the same item again increases its amount.
   - The cart recalculates `subtotal`, `tax`, `discount` and
     `total = max(subtotal + tax - discount, 0)`. An empty order cannot be sent.
   - On the backend, `POST /api/orders` creates the order and its lines in one
     transaction. If tax/discount are omitted, the settings row is used.
3. **Kitchen queue.** The queue shows orders that still need cooking (mock JSON
   today; `GET /api/orders?status=...` after M3). "Ready Order x1" increases
   the item's `ready` count; when `ready` reaches `amount` the line/order leaves
   the queue.
4. **Status state machine (backend).**
   `OPEN → SUBMITTED → PREPARING → READY → SERVED → PAID`, with `CANCELLED`
   allowed from `OPEN` or `SUBMITTED`. Any other change returns `409 Conflict`.
5. **Menu, tables, users, settings.** The backend exposes full CRUD (settings is
   a single GET/PATCH resource). The manager page has Menu, Staff and Settings
   tabs backed by the mock files, with validated dialogs for adding a dish or a
   staff member. The same resources already exist in the API and the UI will
   switch to it in M3.

## Run it locally

### Prerequisites

- Node.js 22.18+ or 24.12+
- npm
- Docker with Compose

### 1. Start PostgreSQL

From the repository root:

```bash
cp .env.example .env          # optional: change the dev password/port
docker compose up -d db
```

The database listens on **host port 5433** because 5432 is usually taken by a
local PostgreSQL install. Data is kept in the `postgres-data` Docker volume.

### 2. Start the backend

```bash
cd backend
cp .env.example .env
npm install
npm run db:migrate            # create the tables (Prisma migrations)
npm run db:seed               # demo users, tables, menu items, settings
npm run start:dev             # http://localhost:3000/api
```

Check it: `curl http://localhost:3000/api` → `Hello World!`

Useful commands:

| Command | What it does |
|---|---|
| `npm run start:dev` | Nest in watch mode |
| `npm run build` | Compile to `dist/` |
| `npm run db:migrate` | Create/apply a Prisma migration |
| `npm run db:seed` | Insert the demo data (safe to re-run) |
| `npm run db:studio` | Open Prisma Studio |
| `npm test` | Backend unit tests |
| `npm run test:e2e` | Backend e2e tests |

### 3. Start the frontend

```bash
cd frontend
npm install
npm run dev                   # http://localhost:5173
```

## Environment variables

**`backend/.env`** (copy from `backend/.env.example`):

| Name | Purpose | Example |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://restaurant:restaurant_dev@localhost:5433/restaurant_orders?schema=public` |
| `PORT` | API port | `3000` |
| `FRONTEND_ORIGIN` | Allowed CORS origin(s), comma-separated | `http://localhost:5173` |

**Root `.env`** (used by `docker-compose.yml`, copy from `.env.example`):

| Name | Purpose | Default |
|---|---|---|
| `POSTGRES_USER` | Database user | `restaurant` |
| `POSTGRES_PASSWORD` | Database password (dev only) | `restaurant_dev` |
| `POSTGRES_DB` | Database name | `restaurant_orders` |
| `DB_PORT` | Host port mapped to PostgreSQL | `5433` |

`.env` files are gitignored; only the `.env.example` files are committed.

## Test accounts

**Backend seed (PostgreSQL):**

| Role | Email | Password |
|---|---|---|
| Waiter | waiter@test.com | waiter123 |
| Kitchen | kitchen@test.com | kitchen123 |
| Manager | manager@test.com | manager123 |

Passwords are stored as bcrypt hashes. **Frontend mock (until M3):** the login
page reads `frontend/public/mocks/users.json` and still uses
`waiter@test.com`, `kitchen@test.com` and `manager@test.com` with password
`123456`.

## API documentation

- Full contract: [docs/api.md](docs/api.md)
- Database diagram: [docs/erd.md](docs/erd.md)
- Base URL: `http://localhost:3000/api`
- Swagger is planned for M4.

Current resources: `/users`, `/menu-items`, `/tables`, `/orders`, `/settings`.
All list endpoints support `?page=&limit=&...` and return
`{ data, total, page, limit }`. Errors always look like:

```json
{ "statusCode": 400, "message": ["price must be an integer number"], "error": "Bad Request" }
```

## Tests

```bash
# Frontend (Vitest): order store and router outlet
cd frontend && npm run test:unit

# Backend (Jest)
cd backend && npm test
```

The backend API test suite (Jest + Supertest for every endpoint, auth and roles)
is scheduled for M4; M2 was checked manually with `curl` for 200/201/204/400/
404/409 responses.

## Milestones

| Milestone | Status |
|---|---|
| M0 Proposal | Done |
| M1 Frontend prototype | Done |
| M2 Backend API | Done (NestJS + Prisma + PostgreSQL in Docker, API contract + ERD) |
| M3 Integrated app | Not started (frontend still on mocks; auth/guards next) |
| M4 Feature complete | Not started |
| M5 Deployed | Not started |

## AI usage

Every AI-assisted change is recorded in [AI_LOG.md](AI_LOG.md), as required by
the course.
