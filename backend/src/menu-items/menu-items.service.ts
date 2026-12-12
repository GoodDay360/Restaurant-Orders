/**
 * MenuItemsService
 *
 * CRUD for the menu plus the search/filter/pagination used by the waiter
 * menu screen. Search matches name, id or price; category and availability
 * can be combined with it.
 */
import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMenuItemDto } from './dto/create-menu-item.dto';
import { QueryMenuItemsDto } from './dto/query-menu-items.dto';
import { UpdateMenuItemDto } from './dto/update-menu-item.dto';

@Injectable()
export class MenuItemsService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateMenuItemDto) {
    return this.prisma.menuItem.create({ data: dto });
  }

  async findAll(query: QueryMenuItemsDto) {
    const where: Prisma.MenuItemWhereInput = {
      ...(query.category ? { category: query.category } : {}),
      ...(query.available !== undefined ? { available: query.available } : {}),
    };

    const search = query.search?.trim();
    if (search) {
      // Prices are stored as integers, so "10,000" is compared as 10000.
      const numeric = Number(search.replaceAll(',', ''));
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        ...(Number.isFinite(numeric)
          ? [{ price: numeric }, { id: numeric }]
          : []),
      ];
    }

    const skip = (query.page - 1) * query.limit;

    const [data, total] = await Promise.all([
      this.prisma.menuItem.findMany({
        where,
        orderBy: { id: 'asc' },
        skip,
        take: query.limit,
      }),
      this.prisma.menuItem.count({ where }),
    ]);

    return { data, total, page: query.page, limit: query.limit };
  }

  async findOne(id: number) {
    const item = await this.prisma.menuItem.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Menu item not found');
    return item;
  }

  async update(id: number, dto: UpdateMenuItemDto) {
    await this.findOne(id);
    return this.prisma.menuItem.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.menuItem.delete({ where: { id } });
  }
}
