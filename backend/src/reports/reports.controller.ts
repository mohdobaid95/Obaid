import { Controller, Get, Param, Query } from '@nestjs/common';
import { ReportsService } from './reports.service';

@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('dashboard')
  getDashboardSummary() {
    return this.reportsService.getDashboardSummary();
  }

  @Get('donor')
  getDonorReport(@Query('regionId') regionId?: string) {
    return this.reportsService.getDonorReport(regionId);
  }

  @Get('forecast/:regionId')
  getForecastReport(@Param('regionId') regionId: string) {
    return this.reportsService.getForecastReport(regionId);
  }
}

