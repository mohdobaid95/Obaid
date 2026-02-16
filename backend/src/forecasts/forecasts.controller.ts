import {
  Controller,
  Get,
  Post,
  Body,
  Param,
} from '@nestjs/common';
import { ForecastsService } from './forecasts.service';
import { CreateForecastDto } from './dto/create-forecast.dto';
import { GenerateForecastDto } from './dto/generate-forecast.dto';

@Controller('forecasts')
export class ForecastsController {
  constructor(private readonly forecastsService: ForecastsService) {}

  @Post()
  create(@Body() createForecastDto: CreateForecastDto) {
    return this.forecastsService.create(createForecastDto);
  }

  @Post('generate')
  generate(@Body() generateForecastDto: GenerateForecastDto) {
    return this.forecastsService.generateForecast(generateForecastDto);
  }

  @Get()
  findAll() {
    return this.forecastsService.findAll();
  }

  @Get('active')
  getActiveForecasts() {
    return this.forecastsService.getActiveForecasts();
  }

  @Get('region/:regionId')
  findByRegion(@Param('regionId') regionId: string) {
    return this.forecastsService.findByRegion(regionId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.forecastsService.findOne(id);
  }
}

