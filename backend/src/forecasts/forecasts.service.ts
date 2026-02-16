import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { HttpService } from '@nestjs/axios';
import { Model } from 'mongoose';
import { firstValueFrom } from 'rxjs';
import { Forecast, ForecastDocument } from './schemas/forecast.schema';
import { CreateForecastDto } from './dto/create-forecast.dto';
import { GenerateForecastDto } from './dto/generate-forecast.dto';

@Injectable()
export class ForecastsService {
  constructor(
    @InjectModel(Forecast.name) private forecastModel: Model<ForecastDocument>,
    private httpService: HttpService,
  ) {}

  async create(createForecastDto: CreateForecastDto): Promise<Forecast> {
    const createdForecast = new this.forecastModel(createForecastDto);
    return createdForecast.save();
  }

  async findAll(): Promise<Forecast[]> {
    return this.forecastModel.find().sort({ targetDate: -1 }).exec();
  }

  async findByRegion(regionId: string): Promise<Forecast[]> {
    return this.forecastModel
      .find({ regionId })
      .sort({ targetDate: -1 })
      .exec();
  }

  async findOne(id: string): Promise<Forecast> {
    return this.forecastModel.findById(id).exec();
  }

  async generateForecast(
    generateForecastDto: GenerateForecastDto,
  ): Promise<Forecast> {
    const aiServiceUrl = process.env.AI_SERVICE_URL || 'http://localhost:5050';

    try {
      const response = await firstValueFrom(
        this.httpService.post(`${aiServiceUrl}/api/forecast`, {
          regionId: generateForecastDto.regionId,
          regionCode: generateForecastDto.regionCode,
          targetDate: generateForecastDto.targetDate,
          modelType: generateForecastDto.modelType || 'prophet',
          historicalData: generateForecastDto.historicalData,
        }),
      );

      // Transform confidenceInterval from object to array format [lower, upper]
      const confidenceInterval = response.data.confidenceInterval
        ? [response.data.confidenceInterval.lower, response.data.confidenceInterval.upper]
        : undefined;

      const forecastData = {
        ...response.data,
        confidenceInterval,
        regionId: generateForecastDto.regionId,
        regionCode: generateForecastDto.regionCode,
        targetDate: new Date(generateForecastDto.targetDate),
        forecastDate: new Date(),
        status: 'active',
      };

      const createdForecast = new this.forecastModel(forecastData);
      return createdForecast.save();
    } catch (error) {
      throw new Error(`Failed to generate forecast: ${error.message}`);
    }
  }

  async getActiveForecasts(): Promise<Forecast[]> {
    return this.forecastModel
      .find({ status: 'active' })
      .sort({ targetDate: 1 })
      .exec();
  }
}

