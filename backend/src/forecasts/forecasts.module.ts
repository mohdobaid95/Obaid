import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { HttpModule } from '@nestjs/axios';
import { ForecastsController } from './forecasts.controller';
import { ForecastsService } from './forecasts.service';
import { Forecast, ForecastSchema } from './schemas/forecast.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Forecast.name, schema: ForecastSchema }]),
    HttpModule.register({
      timeout: 30000,
      maxRedirects: 5,
    }),
  ],
  controllers: [ForecastsController],
  providers: [ForecastsService],
  exports: [ForecastsService],
})
export class ForecastsModule {}
