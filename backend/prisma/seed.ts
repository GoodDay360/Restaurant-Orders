/**
 * prisma/seed.ts
 *
 * Fills a fresh database with demo data:
 * - 3 staff accounts (the password is hashed with bcrypt before saving),
 * - 6 tables,
 * - the same 12 menu items the frontend prototype uses,
 * - the single settings row (tax and discount defaults).
 *
 * Every write is an upsert, so running `npm run db:seed` twice is safe.
 */
import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const users = [
  { name: 'Waiter', email: 'waiter@test.com', password: 'waiter123', role: Role.WAITER },
  { name: 'Kitchen', email: 'kitchen@test.com', password: 'kitchen123', role: Role.KITCHEN },
  { name: 'Manager', email: 'manager@test.com', password: 'manager123', role: Role.MANAGER },
];

const tables = [
  { number: 1, seats: 4 },
  { number: 2, seats: 4 },
  { number: 3, seats: 2 },
  { number: 4, seats: 6 },
  { number: 5, seats: 4 },
  { number: 6, seats: 8 },
];

const menuItems = [
  { id: 1, name: 'សម្លរម្ជូរ', price: 10000, category: 'spicy' },
  { id: 2, name: 'សម្លរកកូរ', price: 12000, category: 'soup' },
  { id: 3, name: 'សម្លរការី', price: 15000, category: 'spicy' },
  { id: 4, name: 'អាម៉ុកត្រី', price: 18000, category: 'steamed' },
  { id: 5, name: 'ឡុកឡាក់', price: 20000, category: 'dry' },
  { id: 6, name: 'បាយសាច់ជ្រូក', price: 8000, category: 'dry' },
  { id: 7, name: 'បាយឆា', price: 9000, category: 'fried' },
  { id: 8, name: 'គុយទាវ', price: 8000, category: 'soup' },
  { id: 9, name: 'នំបញ្ចុក', price: 7000, category: 'soup' },
  { id: 10, name: 'មីឆា', price: 9000, category: 'fried' },
  { id: 11, name: 'កាហ្វេទឹកដោះគោទឹកកក', price: 6000, category: 'drinks' },
  { id: 12, name: 'តែក្រូចឆ្មា', price: 5000, category: 'drinks' },
] as const;

async function main() {
  for (const user of users) {
    const passwordHash = await bcrypt.hash(user.password, 10);
    await prisma.user.upsert({
      where: { email: user.email },
      update: { name: user.name, role: user.role, passwordHash },
      create: { name: user.name, email: user.email, role: user.role, passwordHash },
    });
  }

  for (const table of tables) {
    await prisma.table.upsert({
      where: { number: table.number },
      update: { seats: table.seats },
      create: table,
    });
  }

  for (const item of menuItems) {
    await prisma.menuItem.upsert({
      where: { id: item.id },
      update: {
        name: item.name,
        price: item.price,
        category: item.category,
        image: '/order-items/item-1.jpg',
      },
      create: {
        id: item.id,
        name: item.name,
        price: item.price,
        category: item.category,
        image: '/order-items/item-1.jpg',
      },
    });
  }

  await prisma.settings.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1, tax: 1000, discount: 500 },
  });

  console.log(
    `Seeded ${users.length} users, ${tables.length} tables and ${menuItems.length} menu items.`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
