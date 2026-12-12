/**
 * SettingsService
 *
 * Reads and updates the one Settings row (id = 1) that stores the default tax
 * and discount used for new orders. It is created on demand if missing.
 */
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateSettingsDto } from './dto/update-settings.dto';

@Injectable()
export class SettingsService {
  constructor(private readonly prisma: PrismaService) {}

  get() {
    return this.prisma.settings.upsert({
      where: { id: 1 },
      update: {},
      create: { id: 1 },
    });
  }

  update(dto: UpdateSettingsDto) {
    return this.prisma.settings.upsert({
      where: { id: 1 },
      update: dto,
      create: {
        id: 1,
        tax: dto.tax ?? 0,
        discount: dto.discount ?? 0,
      },
    });
  }
}
