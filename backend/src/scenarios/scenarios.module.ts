import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ScenariosController } from './scenarios.controller';
import { ScenariosService } from './scenarios.service';
import { Scenario, ScenarioSchema } from './schemas/scenario.schema';
import { ForecastsModule } from '../forecasts/forecasts.module';
import { InventoryModule } from '../inventory/inventory.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Scenario.name, schema: ScenarioSchema }]),
    ForecastsModule,
    InventoryModule,
  ],
  controllers: [ScenariosController],
  providers: [ScenariosService],
})
export class ScenariosModule {}

