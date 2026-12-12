/**
 * Root module: wires the configuration, the database and one feature module
 * per resource (users, menu items, tables, orders, settings).
 */
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MenuItemsModule } from './menu-items/menu-items.module';
import { OrdersModule } from './orders/orders.module';
import { PrismaModule } from './prisma/prisma.module';
import { SettingsModule } from './settings/settings.module';
import { TablesModule } from './tables/tables.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    // Loads backend/.env into process.env and makes it available everywhere.
    ConfigModule.forRoot({ isGlobal: true }),
    // One module per resource; each one owns its controller, service and DTOs.
    PrismaModule,
    UsersModule,
    MenuItemsModule,
    TablesModule,
    OrdersModule,
    SettingsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
