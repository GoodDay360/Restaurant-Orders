/**
 * Body for PATCH /api/users/:id.
 * All fields are optional; send only what should change.
 * A new password is hashed again by the service.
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

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  @Length(2, 120)
  name?: string;

  @IsOptional()
  @IsEmail()
  @MaxLength(120)
  email?: string;

  @IsOptional()
  @IsString()
  @Length(8, 64)
  @Matches(/^(?=.*[A-Za-z])(?=.*\d).*$/, {
    message: 'password must contain at least one letter and one digit',
  })
  password?: string;

  @IsOptional()
  @IsEnum(Role)
  role?: Role;
}
