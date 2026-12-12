/**
 * Body for POST /api/users.
 * Password: 8-64 characters with at least one letter and one digit.
 * Role is optional; the database defaults it to WAITER.
 */
import { Role } from '@prisma/client';
import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  Length,
  Matches,
  MaxLength,
} from 'class-validator';

export class CreateUserDto {
  @IsString()
  @Length(2, 120)
  name: string;

  @IsEmail()
  @MaxLength(120)
  email: string;

  @IsString()
  @Length(8, 64)
  @Matches(/^(?=.*[A-Za-z])(?=.*\d).*$/, {
    message: 'password must contain at least one letter and one digit',
  })
  password: string;

  @IsOptional()
  @IsEnum(Role)
  role?: Role;
}
