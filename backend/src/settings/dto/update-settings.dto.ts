/**
 * Body for PATCH /api/settings.
 * Both values are non-negative integers in riel; either may be omitted.
 */
import { IsInt, IsOptional, Min } from 'class-validator';

export class UpdateSettingsDto {
  @IsOptional()
  @IsInt()
  @Min(0)
  tax?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  discount?: number;
}
