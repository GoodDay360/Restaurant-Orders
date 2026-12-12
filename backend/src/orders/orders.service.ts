/**
 * OrdersService
 *
 * Creates an order together with its lines, lists/filters orders, updates the
 * note/tax/discount, enforces the status state machine and deletes orders.
 * Every response includes the computed subtotal and total.
 */
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { OrderStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { QueryOrdersDto } from './dto/query-orders.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

const orderInclude = {
  table: true,
  waiter: { select: { id: true, name: true, email: true, role: true } },
  items: { include: { menuItem: true }, orderBy: { id: 'asc' } },
} satisfies Prisma.OrderInclude;

type OrderWithDetails = Prisma.OrderGetPayload<{
  include: typeof orderInclude;
}>;

// Order status may only move along these arrows (PROPOSAL §7.1).
// Any other change is refused with 409 Conflict.
const ALLOWED_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  [OrderStatus.OPEN]: [OrderStatus.SUBMITTED, OrderStatus.CANCELLED],
  [OrderStatus.SUBMITTED]: [OrderStatus.PREPARING, OrderStatus.CANCELLED],
  [OrderStatus.PREPARING]: [OrderStatus.READY],
  [OrderStatus.READY]: [OrderStatus.SERVED],
  [OrderStatus.SERVED]: [OrderStatus.PAID],
  [OrderStatus.PAID]: [],
  [OrderStatus.CANCELLED]: [],
};

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateOrderDto) {
    const [table, waiter] = await Promise.all([
      this.prisma.table.findUnique({ where: { id: dto.tableId } }),
      this.prisma.user.findUnique({ where: { id: dto.waiterId } }),
    ]);

    if (!table) throw new NotFoundException('Table not found');
    if (!waiter) throw new NotFoundException('Waiter not found');

    // The same menu item can appear twice in the request; keep one line per item.
    const amounts = new Map<number, number>();
    for (const item of dto.items) {
      amounts.set(
        item.menuItemId,
        (amounts.get(item.menuItemId) ?? 0) + item.amount,
      );
    }
    const menuItemIds = [...amounts.keys()];

    const menuItems = await this.prisma.menuItem.findMany({
      where: { id: { in: menuItemIds } },
    });
    if (menuItems.length !== menuItemIds.length) {
      const found = new Set(menuItems.map((item) => item.id));
      const missing = menuItemIds.filter((id) => !found.has(id));
      throw new NotFoundException(`Menu item not found: ${missing.join(', ')}`);
    }

    const unavailable = menuItems.filter((item) => !item.available);
    if (unavailable.length > 0) {
      throw new ConflictException(
        `Menu item not available: ${unavailable.map((item) => item.name).join(', ')}`,
      );
    }

    const settings = await this.prisma.settings.upsert({
      where: { id: 1 },
      update: {},
      create: { id: 1 },
    });

    const order = await this.prisma.order.create({
      data: {
        tableId: dto.tableId,
        waiterId: dto.waiterId,
        note: dto.note ?? '',
        tax: dto.tax ?? settings.tax,
        discount: dto.discount ?? settings.discount,
        items: {
          create: menuItemIds.map((menuItemId) => ({
            menuItemId,
            amount: amounts.get(menuItemId)!,
          })),
        },
      },
      include: orderInclude,
    });

    return this.withTotals(order);
  }

  async findAll(query: QueryOrdersDto) {
    const where: Prisma.OrderWhereInput = {
      ...(query.status ? { status: query.status } : {}),
      ...(query.tableId ? { tableId: query.tableId } : {}),
      ...(query.waiterId ? { waiterId: query.waiterId } : {}),
    };
    const skip = (query.page - 1) * query.limit;

    const [orders, total] = await Promise.all([
      this.prisma.order.findMany({
        where,
        include: orderInclude,
        orderBy: { createdAt: 'desc' },
        skip,
        take: query.limit,
      }),
      this.prisma.order.count({ where }),
    ]);

    return {
      data: orders.map((order) => this.withTotals(order)),
      total,
      page: query.page,
      limit: query.limit,
    };
  }

  async findOne(id: number) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: orderInclude,
    });

    if (!order) throw new NotFoundException('Order not found');
    return this.withTotals(order);
  }

  async update(id: number, dto: UpdateOrderDto) {
    await this.findOne(id);

    const order = await this.prisma.order.update({
      where: { id },
      data: {
        note: dto.note,
        tax: dto.tax,
        discount: dto.discount,
      },
      include: orderInclude,
    });

    return this.withTotals(order);
  }

  async updateStatus(id: number, dto: UpdateOrderStatusDto) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      select: { status: true },
    });

    if (!order) throw new NotFoundException('Order not found');

    if (order.status !== dto.status) {
      const allowed = ALLOWED_TRANSITIONS[order.status];
      if (!allowed.includes(dto.status)) {
        throw new ConflictException(
          `Cannot change order status from ${order.status} to ${dto.status}`,
        );
      }
    }

    const updated = await this.prisma.order.update({
      where: { id },
      data: { status: dto.status },
      include: orderInclude,
    });

    return this.withTotals(updated);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.order.delete({ where: { id } });
  }

  private withTotals(order: OrderWithDetails) {
    const subtotal = order.items.reduce(
      (sum, item) => sum + item.amount * item.menuItem.price,
      0,
    );

    return {
      ...order,
      subtotal,
      total: Math.max(subtotal + order.tax - order.discount, 0),
    };
  }
}
