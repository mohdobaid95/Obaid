import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { InventoryItem, InventoryItemDocument } from './schemas/inventory-item.schema';
import { Redistribution, RedistributionDocument } from './schemas/redistribution.schema';
import { CreateInventoryItemDto } from './dto/create-inventory-item.dto';
import { CreateRedistributionDto } from './dto/create-redistribution.dto';
import { ForecastsService } from '../forecasts/forecasts.service';

@Injectable()
export class InventoryService {
  constructor(
    @InjectModel(InventoryItem.name)
    private inventoryModel: Model<InventoryItemDocument>,
    @InjectModel(Redistribution.name)
    private redistributionModel: Model<RedistributionDocument>,
    private forecastsService: ForecastsService,
  ) {}

  async create(createInventoryItemDto: CreateInventoryItemDto): Promise<InventoryItemDocument> {
    const createdItem = new this.inventoryModel(createInventoryItemDto);
    return createdItem.save();
  }

  async findAll(): Promise<InventoryItemDocument[]> {
    return this.inventoryModel.find().exec();
  }

  async findByRegion(regionId: string): Promise<InventoryItemDocument[]> {
    return this.inventoryModel.find({ regionId, status: 'available' }).exec();
  }

  async findOne(id: string): Promise<InventoryItemDocument | null> {
    return this.inventoryModel.findById(id).exec();
  }

  async update(id: string, updateDto: Partial<CreateInventoryItemDto>): Promise<InventoryItemDocument | null> {
    return this.inventoryModel
      .findByIdAndUpdate(id, updateDto, { new: true })
      .exec();
  }

  async remove(id: string): Promise<void> {
    await this.inventoryModel.findByIdAndDelete(id).exec();
  }

  async getRedistributionSuggestions(regionId: string): Promise<Partial<Redistribution>[]> {
    // Get active forecasts for the region
    const forecasts = await this.forecastsService.findByRegion(regionId);
    const activeForecast = forecasts.find(f => f.status === 'active');

    if (!activeForecast) {
      return [];
    }

    // Get current inventory
    const inventory = await this.findByRegion(regionId);
    const totalInventory = inventory.reduce((sum, item) => sum + item.quantity, 0);

    // Calculate surplus/deficit
    const predictedDemand = activeForecast.predictedDemand;
    const surplus = totalInventory - predictedDemand;

    // If surplus, suggest redistribution
    if (surplus > 0) {
      // Find regions with deficit (simplified - in production, would query other regions)
      // For now, return suggestions based on current data
      const suggestions: Partial<Redistribution>[] = [];

      // This is a simplified version - in production, would analyze all regions
      for (const item of inventory) {
        if (item.quantity > 0 && item._id) {
          suggestions.push({
            fromRegionId: regionId,
            toRegionId: 'target-region-id', // Would be calculated based on deficit regions
            itemId: item._id.toString(),
            quantity: Math.min(item.quantity, surplus * 0.2), // Suggest 20% of surplus
            reason: `Surplus inventory - predicted demand: ${predictedDemand}, current: ${totalInventory}`,
            status: 'suggested',
            priority: surplus > predictedDemand * 0.5 ? 8 : 5,
          });
        }
      }

      return suggestions;
    }

    return [];
  }

  async createRedistribution(
    createRedistributionDto: CreateRedistributionDto,
  ): Promise<RedistributionDocument> {
    const created = new this.redistributionModel(createRedistributionDto);
    return created.save();
  }

  async getRedistributions(): Promise<RedistributionDocument[]> {
    return this.redistributionModel.find().sort({ priority: -1, createdAt: -1 }).exec();
  }

  async updateRedistributionStatus(
    id: string,
    status: string,
  ): Promise<RedistributionDocument | null> {
    return this.redistributionModel
      .findByIdAndUpdate(id, { status }, { new: true })
      .exec();
  }
}

