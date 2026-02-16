import { IsString, IsOptional, IsObject, IsNumber } from 'class-validator';

export class CreateScenarioDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsString()
  regionId: string;

  @IsOptional()
  @IsObject()
  parameters?: {
    demandMultiplier?: number;
    inventoryAdjustment?: number;
    weatherImpact?: number;
    economicImpact?: number;
  };

  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  @IsString()
  createdBy?: string;
}

