# Restaurant Orders – Specification

## Roles
- **WAITER** – takes orders for tables
- **KITCHEN** – prepares orders

## User Stories

### US1 – Log in
As a staff member, I want to log in with my email and password so that only staff can use the system.
- Shows an error if the email is empty or invalid, the password is empty or shorter than 6 characters, or the email/password is wrong.

### US2 – Go to my role's page
As a staff member, I want to be taken to my own page after logging in so that I only see what my job needs.
- Waiter goes to the order page, kitchen goes to the order queue page.

### US3 – Browse menu
As a waiter, I want to see all menu items so that I can choose what to order.
- Each item shows its image, name and price, with a comma every 3 digits (e.g. 10,000៛).

### US4 – Search menu
As a waiter, I want to search the menu so that I can quickly find an item.
- Search matches item name, price (with or without commas) or ID, and shows "No items found" when nothing matches.
- Search is done by the server after I stop typing, shows a loading spinner while waiting, and is kept in the URL (?search=) so it stays after refresh.

### US5 – See kitchen queue
As a cook, I want to see the order queue so that I know what to prepare.
- Shows one order at a time; arrows move to the next/previous order, and shows "No orders" when the queue is empty.
- Each order shows the table number, item name, image, amount, ready count and note ("No note" if empty).

### US6 – Mark items as ready
As a cook, I want to mark items as ready so that the queue only shows what still needs cooking.
- "Ready Order x1" adds 1 to the ready count, and the order is removed from the queue once ready reaches the amount.

### US7 – Default tax and discount
As a waiter, I want tax and discount to be filled in from the restaurant settings so that I don't have to type them for every order.
- Tax and discount (in ៛) start with the values from settings, and I can still change them.
