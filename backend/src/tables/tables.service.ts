/**
 * TablesService
 *
 * CRUD for restaurant tables. The table number is unique, so two tables
 * cannot share the same number.
 */
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTableDto } from './dto/create-table.dto';
import { UpdateTableDto } from './dto/update-table.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';

@Injectable()
export class TablesService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateTableDto) {
    return this.prisma.table.create({ data: dto });
  }

  async findAll(query: PaginationQueryDto) {
    const skip = (query.page - 1) * query.limit;

    const [data, total] = await Promise.all([
      this.prisma.table.findMany({
        orderBy: { number: 'asc' },
        skip,
        take: query.limit,
      }),
      this.prisma.table.count(),
    ]);

    return { data, total, page: query.page, limit: query.limit };
  }

  async findOne(id: number) {
    const table = await this.prisma.table.findUnique({ where: { id } });
    if (!table) throw new NotFoundException('Table not found');
    return table;
  }

  async update(id: number, dto: UpdateTableDto) {
    await this.findOne(id);
    return this.prisma.table.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.table.delete({ where: { id } });
  }
}
