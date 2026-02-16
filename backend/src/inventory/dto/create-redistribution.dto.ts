import { IsString, IsNumber, IsOptional, IsDate } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateRedistributionDto {
  @IsString()
  fromRegionId: string;

  @IsString()
  toRegionId: string;

  @IsString()
  itemId: string;

  @IsNumber()
  quantity: number;

  @IsOptional()
  @IsString()
  reason?: string;

  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  @IsNumber()
  priority?: number;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  estimatedDeliveryDate?: Date;
}

