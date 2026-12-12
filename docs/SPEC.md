# Restaurant Orders – Specification

## Roles
- **WAITER** – takes orders for tables
- **KITCHEN** – prepares orders
- **MANAGER** – manages the menu, staff and settings (manager page is a
  mock-data prototype until M3)

## User Stories

### US1 – Log in
As a staff member, I want to log in with my email and password so that only staff can use the system.
- Shows an error if the email is empty or invalid, the password is empty or shorter than 6 characters, or the email/password is wrong.
- Shows "Failed to load users" if the mock user list cannot be read.

### US2 – Go to my role's page
As a staff member, I want to be taken to my own page after logging in so that I only see what my job needs.
- Waiter goes to the order page, kitchen goes to the order queue page, manager goes to the manager page.

### US3 – Browse menu
As a waiter, I want to see all menu items so that I can choose what to order.
- Each item shows its image, name and price, with a comma every 3 digits (e.g. 10,000៛).
- Shows a loading spinner while the menu loads and a readable error if it cannot load.
- Clicking an item's image or name opens a detail popup with the same image, name and price; the `/order-items/:id` page still works for a direct URL. There, an unknown id shows "Item not found" and a non-numeric id shows "Invalid item id".

### US4 – Search menu
As a waiter, I want to search the menu so that I can quickly find an item.
- Search matches item name, price (with or without commas) or ID, and shows "No items found" when nothing matches.
- Search is done by the server after I stop typing, shows a loading spinner while waiting, and is kept in the URL (?search=) so it stays after refresh.
- The filter button opens a category dialog with Khmer categories (សម្ល, ម្ហូបស្ងួត, ហឹរ, ឆា, ចំហុយ, ភេសជ្ជៈ). The chosen category is kept in the URL (?category=) and combines with search.

### US5 – See kitchen queue
As a cook, I want to see the order queue so that I know what to prepare.
- Shows one order at a time; arrows move to the next/previous order, and shows "No orders" when the queue is empty.
- Each order shows the table number, item name, image, amount, ready count and note ("No note" if empty).
- Shows a loading spinner while the queue loads and a readable error if it cannot load.

### US6 – Mark items as ready
As a cook, I want to mark items as ready so that the queue only shows what still needs cooking.
- "Ready Order x1" adds 1 to the ready count, and the order is removed from the queue once ready reaches the amount.

### US7 – Default tax and discount
As a waiter, I want tax and discount to be filled in from the restaurant settings so that I don't have to type them for every order.
- Tax and discount (in ៛) start with the values from settings, and I can still change them.

### US8 – Take an order
As a waiter, I want to add menu items to an order and change the quantity so that I can check the order and total before sending it to the kitchen.
- Add puts an item in Order Details; adding it again increases its amount.
- The plus/minus buttons and the amount input change the amount, and amount 0 removes the item.
- Subtotal, tax, discount and total update when items, amounts, tax or discount change.
- The note is saved with the order.
- Submit is disabled while the order is empty. Sending is not wired to the
  backend yet (the `POST /orders` endpoint exists from M2).

### US9 – Manage menu (manager, prototype)
As a manager, I want to add, edit and hide menu items so that the menu is always up to date.
- The manager page lists every item with its Khmer category and price.
- A switch hides/shows an item on the waiter menu without deleting it.
- "Add item" opens a validated dialog (name, price, category, optional image,
  availability) and appends the new dish to the list.
- Edit and delete are not implemented yet, and changes are local (they reset on
  refresh) until the frontend calls the API in M3.

### US10 – Manage settings (manager, prototype)
As a manager, I want to change the tax and discount settings so that new orders use the right values.
- The Settings tab loads the current tax and discount.
- "Save changes" shows a local confirmation; the values are not persisted yet.
  The backend `GET/PATCH /settings` endpoints already exist.

## Implementation status (2026-12-12)

Matches the user stories in `PROPOSAL.md`:

| Story | Status |
|---|---|
| US1 Log in | Done |
| US2 Go to my role's page | Done |
| US3 Browse menu | Done |
| US4 Search menu | Done |
| US5 See kitchen queue | Done |
| US6 Mark items as ready | Done |
| US7 Default tax and discount | Done |
| US8 Take an order and send it to the kitchen | In progress (frontend cart, amounts and totals done; backend `POST /orders` exists, frontend not connected yet) |
| US9 Manage menu | In progress (manager page lists the menu, hides/shows items and adds new items on mock data; edit/delete not started) |
| US10 Manage settings | In progress (manager settings form on mock data, saves locally only; backend `GET/PATCH /settings` exists) |

The frontend still uses mock data. From M2 there is a NestJS + Prisma backend in
`backend/` with users, menu items, tables, orders and settings, running on
PostgreSQL in Docker. The manager page (`/manager`) is a prototype on the mock
files: menu visibility, added items/staff and the settings form do not persist
yet. Authentication, guards and ownership checks are not implemented yet (M3),
and the frontend will call the real API from M3.
