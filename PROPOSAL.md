# Project Proposal and System Requirements Specification

- **Domain:** Restaurant Orders
- **Name:** CHHEM SOPHEA
- **ID:** e20230596
- **Course:** Internet Programming I · I4-GIC · ITC · 2026–2027

## 1. Introduction

### 1.1 Purpose

This document proposes the individual project **"Restaurant Orders"** for Internet Programming I and specifies its system requirements in detail. It is the parent document for the design, the code, the tests and the score checks of the semester.

### 1.2 Problem statement

In a small restaurant, orders are written on paper and carried to the kitchen, so tickets get lost or misread, cooks have no clear queue, and the menu is out of date when a dish runs out. The manager also has no simple record of what was ordered and when.

### 1.3 Proposed solution

Restaurant Orders is a web application with three roles. Waiters take orders per table. The kitchen sees a live queue and updates the status of each order. The manager edits the menu, manages tables and staff accounts, and reads order history and basic reports.

### 1.4 Scope

**In scope:**

- Menu management (categories and items, availability, soft delete).
- Order taking per table, with several items and quantities.
- A kitchen queue with order status updates.
- Login with roles, protected routes on frontend and backend.
- Search, filter and pagination on lists.
- Automated tests: component tests (Vitest) and API tests (Jest + Supertest) for the key flows

**Out of scope:**

- Online payment, card terminals and receipts printing.
- Customer-facing ordering (QR code or mobile app for guests).
- Stock and ingredient management.
- Multi-restaurant (multi-tenant) support.
- Native mobile apps.

### 1.5 Definitions and abbreviations

| Term | Meaning |
|---|---|
| SRS | Software Requirements Specification |
| JWT | JSON Web Token, used to prove who is logged in |
| CRUD | Create, read, update, delete |
| IDOR | Insecure direct object reference: reading another user's record by guessing its id |

### 1.6 References

- Internet Programming I: Individual Project Guideline (course document).
- GeeksforGeeks: Software Requirement Specification (SRS) Document Checklist.
- Official documentation of Vue 3, Pinia, Vue Router, Vite, NestJS 11, Prisma, PostgreSQL, Vitest, Jest and Supertest.

## 2. Overall Description

### 2.1 Product perspective

The system is a standalone web application with a single-page frontend (CSR) and a REST API backend. It has no external integrations. It runs on a developer laptop for the course and may be deployed later to a free hosting plan.

### 2.2 User classes

| Role | Who | Main goals | Technical level |
|---|---|---|---|
| WAITER | Floor staff | Open an order for a table, add items, submit to kitchen, mark as served | Basic |
| KITCHEN | Cooks | See the queue, start preparing, mark ready | Basic |
| MANAGER | Owner or manager | Edit menu and tables, manage staff accounts, see all orders and reports | Intermediate |

### 2.3 Operating environment

- Frontend: Vue 3 with TypeScript, built with Vite, state in Pinia, routing with Vue Router. Runs in Chrome, Firefox and Edge.
- Backend: NestJS 11 on Node.js (LTS version).
- Database: PostgreSQL with Prisma as ORM and migration tool.
- Screens: desktop and tablet (a waiter may use a tablet). Phones should work without horizontal scrolling.

### 2.4 Constraints

- One student builds the whole system alone, from week 2 to week 16.
- The stack is fixed by the course: Vue 3 + TypeScript, NestJS, PostgreSQL with Prisma.
- All AI use shall be logged in AI_LOG.md, and the student shall be able to explain all code.

### 2.5 Assumptions and dependencies

- The restaurant has one location and fewer than 30 tables and fewer than 100 menu items (Some information is fake generated for testing purpose).
- Staff have a device with a browser and network access inside the restaurant (Work perfectly fine on local network without internet access).
- Staff accounts are created by the manager; there is no public sign-up for staff.
- Prices use one currency (khmer riel ៛) with no decimals.

## 3. User Stories

| ID | Role | User story |
|---|---|---|
| US1 | Staff | As a staff member, I want to log in with my email and password so that only staff can use the system. |
| US2 | Staff | As a staff member, I want to be taken to my own page after logging in so that I only see what my job needs. |
| US3 | Waiter | As a waiter, I want to see all menu items so that I can choose what to order. |
| US4 | Waiter | As a waiter, I want to search the menu so that I can quickly find an item. |
| US5 | Kitchen | As a cook, I want to see the order queue so that I know what to prepare. |
| US6 | Kitchen | As a cook, I want to mark items as ready so that the queue only shows what still needs cooking. |
| US7 | Waiter | As a waiter, I want tax and discount to be filled in from the restaurant settings so that I don't have to type them for every order. |
| US8 | Waiter | As a waiter, I want to take an order for a table and send it to the kitchen so that the cooks know what to make. |
| US9 | Manager | As a manager, I want to add, edit and hide menu items so that the menu is always up to date. |
| US10 | Manager | As a manager, I want to change the tax and discount settings so that new orders use the right values. |

### 3.1 Acceptance criteria for the 3 most important stories

**US1 – Log in**
- Shows an error if the email is empty or invalid, the password is empty or too short, or the email/password is wrong.
- After login, each role goes to its own page (waiter → order page, kitchen → order queue).

**US8 – Take an order and send it to the kitchen**
- The waiter can add menu items to the order and change the quantity (at least 1).
- Subtotal, tax, discount and total are shown and update when items change.
- An empty order cannot be sent. After sending, the order appears in the kitchen queue.

**US6 – Mark items as ready**
- "Ready Order x1" adds 1 to the ready count of that order.
- The order is removed from the queue once the ready count reaches the amount.

## 4. MVP Scope

**Must-have:**
- US1 Log in
- US2 Go to my role's page
- US3 Browse menu
- US5 See kitchen queue
- US6 Mark items as ready
- US8 Take an order and send it to the kitchen

**Nice-to-have:**
- US4 Search menu
- US7 Default tax and discount
- US9 Manage menu (manager)
- US10 Manage settings (manager)
- Filter and pagination on lists

### 4.1 Frontend prototype status (2026-12-12)

| Story | Status |
|---|---|
| US1 Log in | Done |
| US2 Go to my role's page | Done |
| US3 Browse menu | Done |
| US4 Search menu | Done |
| US5 See kitchen queue | Done |
| US6 Mark items as ready | Done |
| US7 Default tax and discount | Done |
| US8 Take an order and send it to the kitchen | In progress (cart, amounts and totals done; `POST /orders` exists on the backend, frontend not connected yet) |
| US9 Manage menu | In progress (manager page lists the menu, hides/shows items and adds new items on mock data; edit/delete not started) |
| US10 Manage settings | In progress (manager settings form on mock data; not connected to the API) |

The frontend still runs on mock JSON. The M2 backend (NestJS + Prisma +
PostgreSQL in Docker) already implements the API for these stories; the
frontend will call it from M3, together with login and role guards.

## 5. Entities

| Entity | Main attributes | Relations |
|---|---|---|
| User | id, name, email, passwordHash, role (WAITER, KITCHEN, MANAGER) | A waiter has many Orders |
| MenuItem | id, name, price, image, available | Used in many OrderItems |
| Table | id, number, seats | Has many Orders |
| Order | id, tableId, waiterId, status, note, tax, discount, createdAt | Belongs to one Table and one User (waiter), has many OrderItems |
| OrderItem | id, orderId, menuItemId, amount, ready | Belongs to one Order and one MenuItem |
| Settings | tax, discount | Used as default values for new Orders |

## 6. Stretch Feature

Search, filter and pagination.

- The waiter can search the menu (already in the frontend prototype), filter it by category or availability, and see 10 items per page.
- The filter and page state stay in the URL so a refresh keeps the same list.
- The backend already does the filtering and pagination (M2); the frontend still filters the mock data until M3.

## 7. Functional Requirements

### 7.1 Allowed status rules

The backend enforces this state machine (`orders.service.ts`). Any other transition returns status 409 with a readable message. Role checks are added in M3 with the authentication guards.

| From | To | Allowed role |
|---|---|---|
| OPEN | SUBMITTED | WAITER (owner), MANAGER |
| SUBMITTED | PREPARING | KITCHEN, MANAGER |
| PREPARING | READY | KITCHEN, MANAGER |
| READY | SERVED | WAITER (owner), MANAGER |
| SERVED | PAID | WAITER (owner), MANAGER |
| OPEN, SUBMITTED | CANCELLED | WAITER (owner), MANAGER |

### 7.2 Validation rules

These rules are implemented in the backend DTOs (M2); the frontend forms keep
checking the same rules before sending a request.

| Field | Rule |
|---|---|
| email | Valid email format, unique, at most 120 characters |
| password | 8 to 64 characters, at least one letter and one digit |
| name (user, item, category, …etc) | 2 to 120 characters |
| price | Currency only in khmer riel (៛), no decimals |
| quantity | Any integer |
| note | At most 140 characters |
| table number | Any integer (As long as manager set availability of it existence) |
| seats | Any integer (As long as manager set availability of it existence) |

### 7.3 Error handling

| Situation | Status | UI behaviour |
|---|---|---|
| Created | 201 | Success message, list updated |
| Invalid body | 400 | Field messages shown under the form fields |
| No or invalid token | 401 | Redirect to login |
| Wrong role | 403 | "You are not allowed to do this" page or message |
| Unknown id or another user's order | 404 | "Not found" message |
| Conflict (duplicate, bad status change, table in use) | 409 | Readable message from the server |
| Server error | 500 | Generic message, no stack trace shown |

## 8. Non-Functional Requirements

### 8.1 Performance

- Each list endpoint shall respond in under 1s.
- Pages shall become usable under a local network.

### 8.2 Security

- Every endpoint (Except some endpoint that is public) shall require a valid token. Role checks shall be done by a NestJS on the backend, not only hidden in the frontend.
- Users shall not be able to read or change records they do not own (IDOR). The system shall return 404 for another waiter's order.
- All SQL access needs to be properly handled to prevent SQL injection.
- CORS shall allow only the configured frontend origin.
- Login shall be rate limited to 10 attempts per minute per IP address.
- No secret, password or token shall be committed to the repository or written to logs.

### 8.3 Reliability

- Data shall survive a backend restart (stored in PostgreSQL).
- Operations that change several tables (for example adding order items and updating the total) shall run in a transaction.
- The system shall handle the failure of the database or the API by showing an error message and not a blank page.

### 8.4 Usability

- A waiter shall be able to create an order with at most 6 clicks after logging in.
- All form errors shall appear next to the field in plain language.
- Layout shall work from a 360 px wide screen to a 1920 px wide screen.
- Buttons and form controls shall have text labels and shall be usable with the keyboard and touch screen.

### 8.5 Portability

- A person with proper dependencies installed shall be able to clone the repository, configure it and run both apps in under 10 minutes by following README.md.

## 9. Testing Requirements

| Level | Tool | What it covers |
|---|---|---|
| Backend API tests | Jest + Supertest | Key flows, status codes, auth and roles |
| Frontend component tests | Vitest + Vue Test Utils | Real behaviour of components (forms, buttons, lists) |
| Manual checks | Browser and requests.http | Each endpoint with valid and invalid request |

## 10. Risks and mitigation

| Risk | Mitigation |
|---|---|
| Scope grows too large | Try to keep the features as minimal as possible to meet deadline |
| Order state rules become complex | Keeping the state rules as basic as possible to prevent conflict and state lock. |
| Not well documents | The project will not be documented very well since this is a single person project. |
