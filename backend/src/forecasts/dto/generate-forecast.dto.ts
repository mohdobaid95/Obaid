import { IsString, IsDate, IsOptional, IsArray, IsObject } from 'class-validator';
import { Type } from 'class-transformer';

export class GenerateForecastDto {
  @IsString()
  regionId: string;

  @IsString()
  regionCode: string;

  @Type(() => Date)
  @IsDate()
  targetDate: Date;

  @IsOptional()
  @IsString()
  modelType?: string; // 'prophet' or 'xgboost'

  @IsOptional()
  @IsArray()
  historicalData?: Array<{
    date: string;
    demand: number;
  }>;
}

