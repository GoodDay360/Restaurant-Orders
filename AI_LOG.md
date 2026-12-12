# AI usage log

The course requires every use of an AI assistant on this project to be recorded.
For each session I write down what I asked, what I kept, and what I rejected.

## 2026-12-11 — Claude Code

**What I asked**

1. Compare the repository with the M1 Frontend prototype checklist in the course
   guideline, tell me what is missing, and add the missing route (I remembered
   the teacher saying one route could be skipped last time).
2. Set up graphify for this repository.
3. Record every AI use in this file.
4. Keep the user stories and status notes in sync with the code and the
   course guideline, without starting M2 yet.
5. Make the waiter's Add buttons and Order Details panel work: choose dishes,
   change quantities, and see subtotal, tax, discount and total update.

**What I kept**

- `frontend/src/views/OrderItemDetailView/` — new detail page at
  `/order-items/:id` with a route parameter, using its own mock API service
  (`api/order_item.ts`). This makes 4 real routes, which is the M1 requirement.
- `frontend/src/router/index.ts` — registered the `order-item-detail` route.
- `frontend/src/views/OrderView/components/ItemCard.vue` — image and name now
  link to the detail page, and the image uses `orderItem.image`.
- `frontend/src/stores/order.ts` — new Pinia order store for the waiter's order
  lines, note, tax, discount, subtotal and total.
- `frontend/src/views/OrderView/OrderView.vue` — Add now fills Order Details;
  plus/minus and the amount input change quantities; subtotal, tax, discount
  and total recalculate; Submit is blocked for an empty order. Also added a
  visible error state for failed menu and settings requests.
- `frontend/src/views/OrderView/components/ItemDetailTile.vue` — now shows the
  real dish, amount and line price from the order store.
- `frontend/src/views/OrderItemDetailView/` — its Add button adds the dish and
  returns to the order page.
- `frontend/src/types.ts` — added the `OrderLine` interface.
- `frontend/src/__tests__/order.spec.ts` — tests for adding, amounts and totals.
- `frontend/src/views/OrderQueueView/OrderQueueView.vue` — added loading and
  error states.
- `frontend/src/views/LoginView/LoginView.vue` — handled mock-user load failures
  and shows "Failed to load users".
- `frontend/src/__tests__/App.spec.ts` — replaced the stale starter assertion
  ("You did it!") with a test for the route outlet.
- `graphify-out/` — knowledge graph generated with the graphify skill (code,
  docs, wireframes PDF and menu image).
- `docs/SPEC.md` — added the item detail route and the loading/error behaviour
  to US1, US3 and US5, plus an implementation-status table for US1–US10.
- `PROPOSAL.md` — added the frontend prototype status table, noted that
  MANAGER is planned but not implemented, and changed the stretch feature from
  Khmer/English i18n to search, filter and pagination.
- `PROPOSAL.md` validation table — removed the i18n row.
- `MILESTONES.md` — updated the M1 state answer to include the item detail
  page and the order store.
- `docs/SPEC.md` and `PROPOSAL.md` — added US8 as in progress (cart, amounts
  and totals done; sending to the kitchen not started).
- `AI_LOG.md` — this file.

**What I rejected**

- Rejected the Khmer/English i18n stretch feature because the guideline only
  allows search/filter/pagination, file upload, real-time, or a scheduled task.
  Replaced it with search, filter and pagination.
- Did not make Submit send the order to the kitchen; the kitchen queue is still
  mock data, so that needs the backend or a shared queue store later.
- Did not start M2 (no API contract or ERD yet), and did not create the
  `m0` / `m1` git tags that came up during the checklist review; I will tag the
  repository before submitting.

## 2026-12-12 — Claude Code

**What I asked**

1. Redesign the login screen to match the app palette, using Tailwind instead
   of a separate CSS file.
2. Replace the top-bar menu button with a red Logout button and a confirmation
   popup.
3. Add animate.css and AOS to every route.
4. Clicking a menu item should open a popup instead of navigating to
   `/order-items/:id`, with a Khmer default note (sugar, salt, MSG) under the
   price; the "Default Note" heading stays English for i18n.
5. Make the filter icon open a category dialog with Khmer categories and
   square tiles.
6. Start M2 with the backend in `/backend`.
7. Add comments explaining what each important file does.
8. Explain the whole app in README.md.
9. Add a manager page and manager account, using the same UI structure as the
   waiter and kitchen pages.

**What I kept**

- `frontend/src/views/LoginView/LoginView.vue` — split card design (slate brand
  panel, orange logo, white form), validation kept, password show/hide.
  `LoginView.css` deleted; styles use Tailwind with palette tokens added to
  `frontend/src/main.css` (`@theme`). Fields keep 12px corners with
  `[&_.v-field]:rounded-xl!`.
- `frontend/src/components/LogoutButton.vue` — red button + confirmation
  dialog; clears the auth and order stores and returns to login. Used in the
  order and kitchen top bars.
- `frontend/src/App.vue`, `frontend/src/main.ts` — animate.css fade between
  routes; AOS initialized and refreshed on route changes and after async data.
- `frontend/src/views/OrderView/components/ItemDetailDialog.vue` — menu item
  popup with image, price, Khmer Default Note and Add to order.
- `frontend/src/views/OrderView/components/ItemCard.vue` — image/name now emit
  `open`; RouterLinks removed.
- `frontend/src/views/OrderView/components/FilterDialog.vue` and
  `frontend/src/views/OrderView/categories.ts` — Khmer category tiles
  (ទាំងអស់, សម្ល, ម្ហូបស្ងួត, ហឹរ, ឆា, ចំហុយ, ភេសជ្ជៈ), English dialog title,
  filter kept in `?category=`.
- Backend (M2) in `/backend`: NestJS 11, Prisma 6 + PostgreSQL 16 in Docker,
  modules for users, menu items, tables, orders and settings, DTO validation,
  bcrypt password hashing, Prisma error filter, pagination, menu search/filter,
  order status state machine, seed script with demo data.
- `docker-compose.yml` (database on host port 5433), `backend/.env.example`,
  root `.env.example`.
- `docs/api.md`, `docs/erd.md`, M2 answer in `MILESTONES.md`, updated README
  and SPEC.
- Comments added across backend files (file headers + the important steps).
- `frontend/src/views/ManagerView/` — new `/manager` page with the same top bar
  and light content area as the other pages, plus Menu / Staff / Settings tabs:
  menu availability switches, staff list with role chips, and a tax/discount
  form. It uses its own mock API helpers under `ManagerView/api/`.
- `frontend/public/mocks/users.json` — added the manager account
  (`manager@test.com` / `123456` for the mock login).
- `frontend/src/router/index.ts`, `LoginView.vue`, `types.ts` — manager route,
  redirect after login, and `manager` added to the `Role` type.
- `frontend/public/mocks/order-items.json`, `types.ts` — added `available` to
  menu items (used by the manager switches).
- `frontend/src/views/ManagerView/components/AddMenuItemDialog.vue` and
  `AddStaffDialog.vue` — validated dialogs for adding a dish (name, price,
  category, image, availability) and a staff member (name, email, role, with a
  duplicate-email check). New rows are appended to the local lists.
- Documentation refreshed to match the code: root README, `docs/SPEC.md`
  (US9/US10 added), `PROPOSAL.md` status and rules, `docs/api.md` frontend
  note, and project-specific `frontend/README.md` / `backend/README.md`.

**What I rejected**

- Did not add authentication, JWT guards or role checks yet; that is M3.
- Did not add Swagger yet; planned for M4, so docs/api.md is the contract for now.
- Did not connect the frontend to the backend; the UI still uses
  `public/mocks` until M3.
- Did not write the full Jest + Supertest API suite yet (M4); M2 endpoints were
  verified manually with curl.
- The manager page is a UI prototype on mock data: edit/delete forms are not
  written yet, and added items, staff and settings changes are local until M3.

## Template for later entries

```markdown
## YYYY-MM-DD — <assistant / tool>

**What I asked**
- ...

**What I kept**
- ...

**What I rejected**
- ...
```
