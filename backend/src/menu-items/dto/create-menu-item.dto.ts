/**
 * Body for POST /api/menu-items.
 * price is an integer amount in riel (no decimals) and category must be one
 * of the enum values (soup, dry, spicy, fried, steamed, drinks).
 */
import { Category } from '@prisma/client';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Length,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateMenuItemDto {
  @IsString()
  @Length(2, 120)
  name: string;

  @IsInt()
  @Min(0)
  price: number;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  image?: string;

  @IsEnum(Category)
  category: Category;

  @IsOptional()
  @IsBoolean()
  available?: boolean;
}
