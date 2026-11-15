# Milestone 0

## Which story did you cut from the MVP, and why?

Cut: US9 – Manage menu (manager).
- Why: the main flow is waiter takes order -> kitchen makes it -> mark ready. The menu can come from seed/mock data for now, so the app still works without the manager page.
- Manage menu also needs a lot of extra work (add/edit forms, image, manager role checks), so it's safer to finish the main flow first and add it later.

# Milestone 1

## What state lives in the store and what stays inside a component? Why?

Store (Pinia auth store):
- Logged in user's email, password and role.
- Why: more than one page needs to know who is logged in, and it has to stay when we change route.
- Password is only for testing, a real app would keep a token instead.

Component:
- Login page: form inputs and error message.
- Order page: menu items, search text, loading state, tax and discount.
- Order queue page: queue items and current slide.
- Why: only that page uses it, and it's fine to reset when we leave the page.

Simple rule: many pages need it = store, only one page needs it = component.
