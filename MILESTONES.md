# Milestone 0

## Which story did you cut from the MVP, and why?

Cut: US9 – Manage menu (manager).
- Why: the main flow is waiter takes order -> kitchen makes it -> mark ready. The menu can come from seed/mock data for now, so the app still works without the manager page.
- Manage menu also needs a lot of extra work (add/edit forms, image, manager role checks), so it's safer to finish the main flow first and add it later.

# Milestone 1

## What state lives in the store and what stays inside a component? Why?

Store (Pinia):
- Auth store: the logged in user's email, password and role.
- Order store: the order lines (item and amount), note, tax and discount.
- Why: more than one page needs them. The auth store decides who is logged in, and both the order page and the item detail page add to the same order, so it must stay when we change route.
- Password is only for testing, a real app would keep a token instead.

Component:
- Login page: form inputs and error message.
- Order page: menu items, search text, loading state and the submit message.
- Order queue page: queue items and current slide.
- Item detail page: the selected item, loading state and error message.
- Why: only that page uses it, and it's fine to reset when we leave the page.

Simple rule: many pages need it = store, only one page needs it = component.

# Milestone 2

## Why did you choose this relation (1-N or N-N) between two of your entities?

Chosen relation: **Order 1-N OrderItem** (one order has many order lines).
Implemented in `backend/prisma/schema.prisma` (with
`@@unique([orderId, menuItemId])`) and `backend/src/orders/orders.service.ts`.

- An order owns its lines: a line has no meaning without the order it belongs
  to, so the foreign key lives on `OrderItem.orderId` and deleting an order
  deletes its lines (`onDelete: Cascade`).
- It is not a direct N-N between Order and MenuItem because a line carries its
  own data: `amount` (how many) and `ready` (how many are cooked). A plain
  join table would have nowhere to put that data.
- The pair `(orderId, menuItemId)` is unique, so adding the same dish twice
  updates one line instead of creating a duplicate. In the API, duplicate
  lines in the request are merged by adding the amounts.
- MenuItem 1-N OrderItem is the other side of the same relation: one dish can
  appear in many orders, but each line points to exactly one dish. Together
  the two 1-N relations make OrderItem a real entity, not a hidden N-N table.

