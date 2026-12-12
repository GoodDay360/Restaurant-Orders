/**
 * Body for PATCH /api/orders/:id/status.
 * The service checks that the requested status is reachable from the current
 * one, otherwise it returns 409 Conflict.
 */
import { OrderStatus } from '@prisma/client';
import { IsEnum } from 'class-validator';

export class UpdateOrderStatusDto {
  @IsEnum(OrderStatus)
  status: OrderStatus;
}
