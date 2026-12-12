/**
 * PrismaModule
 *
 * Registers PrismaService once and exports it globally so every feature
 * module can inject the database client.
 */
import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

// Global so every feature module can inject PrismaService without importing
// PrismaModule again.
@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
