/**
 * Query for GET /api/orders:
 * ?status=&tableId=&waiterId=&page=&limit=
 */
import { OrderStatus } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, Min } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';

export class QueryOrdersDto extends PaginationQueryDto {
  @IsOptional()
  @IsEnum(OrderStatus)
  status?: OrderStatus;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  tableId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  waiterId?: number;
}
