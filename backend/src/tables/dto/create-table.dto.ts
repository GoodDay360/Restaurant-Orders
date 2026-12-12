/**
 * Body for POST /api/tables.
 * number is unique and both values are positive integers.
 */
import { IsInt, Min } from 'class-validator';

export class CreateTableDto {
  @IsInt()
  @Min(1)
  number: number;

  @IsInt()
  @Min(1)
  seats: number;
}
