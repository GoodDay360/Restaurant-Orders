/**
 * PrismaService
 *
 * The single database client for the whole API. Feature services inject it
 * instead of creating their own PrismaClient.
 */
import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

// Thin wrapper around PrismaClient so Nest can inject it and close the
// database connection when the application stops.
@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
