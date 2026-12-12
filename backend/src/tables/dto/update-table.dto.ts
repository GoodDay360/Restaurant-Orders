/**
 * Body for PATCH /api/tables/:id; every field is optional.
 */
import { IsInt, IsOptional, Min } from 'class-validator';

export class UpdateTableDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  number?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  seats?: number;
}
