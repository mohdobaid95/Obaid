import { Injectable } from '@nestjs/common';
import { ForecastsService } from '../forecasts/forecasts.service';
import { InventoryService } from '../inventory/inventory.service';
import { RegionsService } from '../regions/regions.service';

@Injectable()
export class ReportsService {
  constructor(
    private forecastsService: ForecastsService,
    private inventoryService: InventoryService,
    private regionsService: RegionsService,
  ) {}

  async getDashboardSummary() {
    const regions = await this.regionsService.findAll();
    const forecasts = await this.forecastsService.getActiveForecasts();
    const redistributions = await this.inventoryService.getRedistributions();

    const summary = {
      totalRegions: regions.length,
      activeForecasts: forecasts.length,
      pendingRedistributions: redistributions.filter(r => r.status === 'suggested').length,
      totalPredictedDemand: forecasts.reduce((sum, f) => sum + f.predictedDemand, 0),
      regions: await Promise.all(
        regions.map(async (region) => {
          const regionForecasts = await this.forecastsService.findByRegion(region._id.toString());
          const regionInventory = await this.inventoryService.findByRegion(region._id.toString());
          const totalInventory = regionInventory.reduce((sum, item) => sum + item.quantity, 0);
          const activeForecast = regionForecasts.find(f => f.status === 'active');

          return {
            id: region._id,
            name: region.name,
            code: region.code,
            predictedDemand: activeForecast?.predictedDemand || 0,
            currentInventory: totalInventory,
            gap: (activeForecast?.predictedDemand || 0) - totalInventory,
          };
        }),
      ),
    };

    return summary;
  }

  async getDonorReport(regionId?: string) {
    const regions = regionId
      ? [await this.regionsService.findOne(regionId)]
      : await this.regionsService.findAll();

    const report = {
      generatedAt: new Date(),
      regions: await Promise.all(
        regions.map(async (region) => {
          if (!region) return null;
          const forecasts = await this.forecastsService.findByRegion(region._id.toString());
          const inventory = await this.inventoryService.findByRegion(region._id.toString());
          const activeForecast = forecasts.find(f => f.status === 'active');
          const totalInventory = inventory.reduce((sum, item) => sum + item.quantity, 0);

          return {
            regionName: region.name,
            regionCode: region.code,
            population: region.population,
            povertyRate: region.povertyRate,
            predictedDemand: activeForecast?.predictedDemand || 0,
            currentInventory: totalInventory,
            gap: (activeForecast?.predictedDemand || 0) - totalInventory,
            impact: {
              peopleServed: Math.floor(totalInventory / 10), // Assuming 10 units per person
              peopleNeeded: Math.ceil(((activeForecast?.predictedDemand || 0) - totalInventory) / 10),
            },
          };
        }),
      ),
    };

    return report;
  }

  async getForecastReport(regionId: string) {
    const region = await this.regionsService.findOne(regionId);
    const forecasts = await this.forecastsService.findByRegion(regionId);
    const inventory = await this.inventoryService.findByRegion(regionId);

    return {
      region: {
        name: region.name,
        code: region.code,
      },
      forecasts: forecasts.map((f) => ({
        targetDate: f.targetDate,
        predictedDemand: f.predictedDemand,
        confidenceInterval: f.confidenceInterval
          ? {
              lower: f.confidenceInterval[0],
              upper: f.confidenceInterval[1],
            }
          : undefined,
        modelType: f.modelType,
        status: f.status,
      })),
      currentInventory: inventory.reduce((sum, item) => sum + item.quantity, 0),
      inventoryByCategory: inventory.reduce((acc, item) => {
        acc[item.category] = (acc[item.category] || 0) + item.quantity;
        return acc;
      }, {}),
    };
  }
}

