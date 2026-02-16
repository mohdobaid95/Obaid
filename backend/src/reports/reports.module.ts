import { Module } from '@nestjs/common';
import { ReportsController } from './reports.controller';
import { ReportsService } from './reports.service';
import { ForecastsModule } from '../forecasts/forecasts.module';
import { InventoryModule } from '../inventory/inventory.module';
import { RegionsModule } from '../regions/regions.module';

@Module({
  imports: [ForecastsModule, InventoryModule, RegionsModule],
  controllers: [ReportsController],
  providers: [ReportsService],
})
export class ReportsModule {}

