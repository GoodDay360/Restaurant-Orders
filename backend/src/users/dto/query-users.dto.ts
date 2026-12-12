/**
 * Query for GET /api/users, e.g. ?role=WAITER&page=1&limit=10.
 * Extends the shared pagination DTO.
 */
import { Role } from '@prisma/client';
import { IsEnum, IsOptional } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';

export class QueryUsersDto extends PaginationQueryDto {
  @IsOptional()
  @IsEnum(Role)
  role?: Role;
}
