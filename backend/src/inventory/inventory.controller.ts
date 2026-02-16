import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  Delete,
} from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { CreateInventoryItemDto } from './dto/create-inventory-item.dto';
import { CreateRedistributionDto } from './dto/create-redistribution.dto';

@Controller('inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Post()
  create(@Body() createInventoryItemDto: CreateInventoryItemDto) {
    return this.inventoryService.create(createInventoryItemDto);
  }

  @Get()
  findAll() {
    return this.inventoryService.findAll();
  }

  @Get('region/:regionId')
  findByRegion(@Param('regionId') regionId: string) {
    return this.inventoryService.findByRegion(regionId);
  }

  @Get('redistribution-suggestions/:regionId')
  getRedistributionSuggestions(@Param('regionId') regionId: string) {
    return this.inventoryService.getRedistributionSuggestions(regionId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.inventoryService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDto: Partial<CreateInventoryItemDto>) {
    return this.inventoryService.update(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.inventoryService.remove(id);
  }

  @Post('redistribution')
  createRedistribution(@Body() createRedistributionDto: CreateRedistributionDto) {
    return this.inventoryService.createRedistribution(createRedistributionDto);
  }

  @Get('redistribution/all')
  getRedistributions() {
    return this.inventoryService.getRedistributions();
  }

  @Patch('redistribution/:id/status')
  updateRedistributionStatus(
    @Param('id') id: string,
    @Body() body: { status: string },
  ) {
    return this.inventoryService.updateRedistributionStatus(id, body.status);
  }
}

