import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ForecastsModule } from './forecasts/forecasts.module';
import { InventoryModule } from './inventory/inventory.module';
import { RegionsModule } from './regions/regions.module';
import { ScenariosModule } from './scenarios/scenarios.module';
import { ReportsModule } from './reports/reports.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://localhost:27017/food-assistance'),
    ForecastsModule,
    InventoryModule,
    RegionsModule,
    ScenariosModule,
    ReportsModule,
  ],
})
export class AppModule {}

