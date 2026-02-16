import { IsString, IsNumber, IsDate, IsOptional, IsObject, IsArray } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateForecastDto {
  @IsString()
  regionId: string;

  @IsString()
  regionCode: string;

  @Type(() => Date)
  @IsDate()
  targetDate: Date;

  @IsNumber()
  predictedDemand: number;

  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  confidenceInterval?: number[];

  @IsOptional()
  @IsString()
  modelType?: string;

  @IsOptional()
  @IsObject()
  features?: {
    historicalAverage?: number;
    seasonality?: number;
    economicIndicators?: number;
    weatherFactors?: number;
  };
}

