/**
 * Body for PATCH /api/orders/:id: note, tax and discount.
 * Status has its own endpoint because it follows the state machine.
 */
import { IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class UpdateOrderDto {
  @IsOptional()
  @IsString()
  @MaxLength(140)
  note?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  tax?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  discount?: number;
}
