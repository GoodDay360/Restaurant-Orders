# API contract — Restaurant Orders

Base URL: `http://localhost:3000/api`

The API is written before/with the code. Validation happens on the server with
DTOs; every error uses the JSON shape at the bottom of this page.

> **Authentication:** M2 has no guards yet. Every endpoint is temporarily
> public; JWT auth, role guards and ownership checks are the M3 milestone.
> The "Who can call" column shows the intended rule.
>
> **Frontend status:** the SPA still reads `frontend/public/mocks/*.json`.
> These endpoints are ready for the M3 integration.

## Pagination

Every list endpoint accepts `?page=1&limit=10` (limit max 100) and returns:

```json
{ "data": [], "total": 0, "page": 1, "limit": 10 }
```

## Users

| Method | Path | Who can call | Request body | Success | Errors |
|---|---|---|---|---|---|
| POST | `/users` | manager (public now) | `{ name, email, password, role? }` | 201 User | 400, 409 |
| GET | `/users?page=&limit=&role=` | manager (public now) | - | 200 `{ data, total, page, limit }` | 400 |
| GET | `/users/:id` | manager (public now) | - | 200 User | 400, 404 |
| PATCH | `/users/:id` | manager (public now) | `{ name?, email?, password?, role? }` | 200 User | 400, 404, 409 |
| DELETE | `/users/:id` | manager (public now) | - | 204 | 400, 404, 409 |

`User` responses never include `passwordHash`. Passwords are hashed with
bcrypt and must be 8–64 characters with at least one letter and one digit.

## Menu items

| Method | Path | Who can call | Request body | Success | Errors |
|---|---|---|---|---|---|
| POST | `/menu-items` | manager (public now) | `{ name, price, category, image?, available? }` | 201 MenuItem | 400 |
| GET | `/menu-items?search=&category=&available=&page=&limit=` | any staff | - | 200 `{ data, total, page, limit }` | 400 |
| GET | `/menu-items/:id` | any staff | - | 200 MenuItem | 400, 404 |
| PATCH | `/menu-items/:id` | manager (public now) | partial MenuItem | 200 MenuItem | 400, 404 |
| DELETE | `/menu-items/:id` | manager (public now) | - | 204 | 400, 404, 409 |

- `category` is one of `soup`, `dry`, `spicy`, `fried`, `steamed`, `drinks`.
- `search` matches name, price (with or without commas) or id.
- `price` is an integer amount in riel (no decimals).
- `available: false` hides an item without deleting it.

## Tables

| Method | Path | Who can call | Request body | Success | Errors |
|---|---|---|---|---|---|
| POST | `/tables` | manager (public now) | `{ number, seats }` | 201 Table | 400, 409 |
| GET | `/tables?page=&limit=` | any staff | - | 200 `{ data, total, page, limit }` | 400 |
| GET | `/tables/:id` | any staff | - | 200 Table | 400, 404 |
| PATCH | `/tables/:id` | manager (public now) | `{ number?, seats? }` | 200 Table | 400, 404, 409 |
| DELETE | `/tables/:id` | manager (public now) | - | 204 | 400, 404, 409 |

## Orders

| Method | Path | Who can call | Request body | Success | Errors |
|---|---|---|---|---|---|
| POST | `/orders` | waiter | `{ tableId, waiterId, note?, tax?, discount?, items: [{ menuItemId, amount }] }` | 201 Order | 400, 404, 409 |
| GET | `/orders?status=&tableId=&waiterId=&page=&limit=` | waiter/kitchen/manager | - | 200 `{ data, total, page, limit }` | 400 |
| GET | `/orders/:id` | waiter/kitchen/manager | - | 200 Order | 400, 404 |
| PATCH | `/orders/:id` | waiter (owner) | `{ note?, tax?, discount? }` | 200 Order | 400, 404 |
| PATCH | `/orders/:id/status` | see state table | `{ status }` | 200 Order | 400, 404, 409 |
| DELETE | `/orders/:id` | manager | - | 204 | 400, 404 |

- If `tax`/`discount` are omitted, the values from `/settings` are copied.
- Lines with the same `menuItemId` are merged (amounts added).
- The order response adds `subtotal` and `total`:
  `total = max(subtotal + tax - discount, 0)`.
- Only available menu items can be added; unavailable ones return 409.

### Order status transitions

| From | To | Allowed role (M3) |
|---|---|---|
| OPEN | SUBMITTED, CANCELLED | waiter (owner), manager |
| SUBMITTED | PREPARING, CANCELLED | kitchen, manager |
| PREPARING | READY | kitchen, manager |
| READY | SERVED | waiter (owner), manager |
| SERVED | PAID | waiter (owner), manager |
| PAID, CANCELLED | - | no further change |

Any other transition returns **409 Conflict**.

## Settings

| Method | Path | Who can call | Request body | Success | Errors |
|---|---|---|---|---|---|
| GET | `/settings` | any staff | - | 200 Settings | - |
| PATCH | `/settings` | manager (public now) | `{ tax?, discount? }` | 200 Settings | 400 |

The settings are one row (`id = 1`); it is created automatically if missing.

## Health

| Method | Path | Success |
|---|---|---|
| GET | `/api` | 200 `Hello World!` |

## Error format

All errors use the Nest JSON shape:

```json
{
  "statusCode": 400,
  "message": ["email must be an email"],
  "error": "Bad Request"
}
```

| Status | When |
|---|---|
| 400 | Invalid body or query (DTO validation), non-numeric id |
| 404 | Unknown id |
| 409 | Duplicate email/table number, bad status change, unavailable item |
| 500 | Unexpected server error (no stack trace in the response) |
