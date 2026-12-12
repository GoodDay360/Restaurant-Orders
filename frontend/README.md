# Restaurant Orders — Frontend

Vue 3 + TypeScript single-page app for the restaurant staff. It contains the
login screen and the waiter, kitchen and manager pages.

See the [root README](../README.md) for the whole project (architecture, backend
setup, database and milestones).

## Stack

- Vue 3 + TypeScript, built with Vite
- Vue Router (5 routes) and Pinia (auth and order stores)
- Vuetify components with a Tailwind-based layout
- animate.css route fades and AOS scroll animations
- Vitest + Vue Test Utils, ESLint

## Run it

```bash
npm install
npm run dev          # http://localhost:5173
```

The frontend currently reads mock JSON from `public/mocks/` (M1 prototype).
It will call the NestJS API in M3.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start Vite in development |
| `npm run build` | Type-check and build for production |
| `npm run type-check` | Run `vue-tsc` |
| `npm run lint` | Run oxlint + ESLint |
| `npm run test:unit` | Run the Vitest suite |

## Routes

| Route | Page | Who |
|---|---|---|
| `/login` | LoginView | everyone |
| `/order` | OrderView (menu, cart, totals) | waiter |
| `/order-items/:id` | OrderItemDetailView (direct link) | waiter |
| `/orderqueue` | OrderQueueView (kitchen queue) | kitchen |
| `/manager` | ManagerView (Menu, Staff, Settings tabs) | manager |

## Mock accounts (until M3)

| Role | Email | Password |
|---|---|---|
| Waiter | waiter@test.com | 123456 |
| Kitchen | kitchen@test.com | 123456 |
| Manager | manager@test.com | 123456 |

These come from `public/mocks/users.json`. The real hashed accounts are created
by the backend seed script.

## Structure

```
src/
  components/              shared components (LogoutButton)
  stores/                  Pinia stores (auth, order)
  views/<View>/
    api/                   one service file per view, reads public/mocks
    components/            view-specific components and dialogs
    <View>.vue
  __tests__/               Vitest tests
public/
  mocks/                   users, order-items, order-item-queue, settings
  order-items/             menu images
```

Each view owns its `api/` folder and its components, matching the backend's
one-folder-per-resource style.

## More documentation

- [API contract](../docs/api.md)
- [Specification](../docs/SPEC.md)
- [Database diagram](../docs/erd.md)
- [Milestones](../MILESTONES.md)
