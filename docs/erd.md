# Entity relationship diagram

```mermaid
erDiagram
    USER ||--o{ ORDER : "waiter takes"
    TABLE ||--o{ ORDER : "is used by"
    ORDER ||--o{ ORDER_ITEM : "contains"
    MENU_ITEM ||--o{ ORDER_ITEM : "appears in"
    SETTINGS {
        int id PK
        int tax
        int discount
    }
    USER {
        int id PK
        string name
        string email UK
        string passwordHash
        Role role
    }
    TABLE {
        int id PK
        int number UK
        int seats
    }
    MENU_ITEM {
        int id PK
        string name
        int price
        string image
        Category category
        boolean available
    }
    ORDER {
        int id PK
        int tableId FK
        int waiterId FK
        OrderStatus status
        string note
        int tax
        int discount
        datetime createdAt
    }
    ORDER_ITEM {
        int id PK
        int orderId FK
        int menuItemId FK
        int amount
        int ready
    }
```

## Relations

- **User 1–N Order** — one waiter takes many orders; each order has one waiter.
- **Table 1–N Order** — a table is used by many orders over time.
- **Order 1–N OrderItem** — an order owns its lines. Deleting an order deletes
  its lines (`onDelete: Cascade`).
- **MenuItem 1–N OrderItem** — one dish appears in many order lines, but each
  line points to exactly one dish.

## Why OrderItem is its own entity

A pure many-to-many table between Order and MenuItem could only store the two
ids. Here each line also needs `amount` and `ready`, and the pair
`(orderId, menuItemId)` is unique. So the join row has its own identity and
lifecycle: it is a 1–N entity on both sides, not a hidden N–N table.

## Enums

- `Role`: `WAITER`, `KITCHEN`, `MANAGER`
- `Category`: `soup`, `dry`, `spicy`, `fried`, `steamed`, `drinks`
- `OrderStatus`: `OPEN`, `SUBMITTED`, `PREPARING`, `READY`, `SERVED`, `PAID`,
  `CANCELLED`
