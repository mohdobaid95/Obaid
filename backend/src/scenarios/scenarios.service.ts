import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Scenario, ScenarioDocument } from './schemas/scenario.schema';
import { CreateScenarioDto } from './dto/create-scenario.dto';
import { RunScenarioDto } from './dto/run-scenario.dto';
import { ForecastsService } from '../forecasts/forecasts.service';
import { InventoryService } from '../inventory/inventory.service';

@Injectable()
export class ScenariosService {
  constructor(
    @InjectModel(Scenario.name) private scenarioModel: Model<ScenarioDocument>,
    private forecastsService: ForecastsService,
    private inventoryService: InventoryService,
  ) {}

  async create(createScenarioDto: CreateScenarioDto): Promise<ScenarioDocument> {
    const createdScenario = new this.scenarioModel(createScenarioDto);
    return createdScenario.save();
  }

  async findAll(): Promise<ScenarioDocument[]> {
    return this.scenarioModel.find().sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string): Promise<ScenarioDocument | null> {
    return this.scenarioModel.findById(id).exec();
  }

  async runScenario(runScenarioDto: RunScenarioDto): Promise<ScenarioDocument> {
    const scenario = await this.findOne(runScenarioDto.scenarioId);
    if (!scenario) {
      throw new Error('Scenario not found');
    }

    // Get base forecast
    const forecasts = await this.forecastsService.findByRegion(scenario.regionId);
    const baseForecast = forecasts.find(f => f.status === 'active');

    if (!baseForecast) {
      throw new Error('No active forecast found for this region');
    }

    // Apply scenario parameters
    const adjustedDemand =
      baseForecast.predictedDemand * (scenario.parameters.demandMultiplier || 1);

    // Get current inventory
    const inventory = await this.inventoryService.findByRegion(scenario.regionId);
    const totalInventory = inventory.reduce((sum, item) => sum + item.quantity, 0);
    const adjustedInventory = totalInventory + (scenario.parameters.inventoryAdjustment || 0);

    // Calculate gap
    const inventoryGap = adjustedDemand - adjustedInventory;

    // Generate recommendations
    const recommendations: string[] = [];
    if (inventoryGap > 0) {
      recommendations.push(
        `Increase inventory by ${inventoryGap.toFixed(0)} units to meet predicted demand`,
      );
      recommendations.push('Consider requesting additional donations');
      recommendations.push('Explore redistribution from surplus regions');
    } else if (inventoryGap < 0) {
      recommendations.push(
        `Surplus of ${Math.abs(inventoryGap).toFixed(0)} units - consider redistribution`,
      );
    } else {
      recommendations.push('Inventory levels match predicted demand');
    }

    // Update scenario with results
    scenario.results = {
      predictedDemand: adjustedDemand,
      inventoryGap,
      recommendations,
    };
    scenario.status = 'completed';

    return scenario.save();
  }

  async update(id: string, updateDto: Partial<CreateScenarioDto>): Promise<ScenarioDocument | null> {
    return this.scenarioModel.findByIdAndUpdate(id, updateDto, { new: true }).exec();
  }

  async remove(id: string): Promise<void> {
    await this.scenarioModel.findByIdAndDelete(id).exec();
  }
}

