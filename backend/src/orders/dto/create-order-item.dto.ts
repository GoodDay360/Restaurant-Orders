/**
 * One line inside POST /api/orders: which menu item and how many.
 */
import { IsInt, Min } from 'class-validator';

export class CreateOrderItemDto {
  @IsInt()
  @Min(1)
  menuItemId: number;

  @IsInt()
  @Min(1)
  amount: number;
}
