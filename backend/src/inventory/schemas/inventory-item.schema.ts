import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type InventoryItemDocument = InventoryItem & Document;

@Schema({ timestamps: true })
export class InventoryItem {
  _id?: Types.ObjectId;
  @Prop({ required: true })
  regionId: string;

  @Prop({ required: true })
  regionCode: string;

  @Prop({ required: true })
  category: string; // 'produce', 'canned', 'dairy', 'meat', etc.

  @Prop({ required: true })
  itemName: string;

  @Prop({ required: true })
  quantity: number;

  @Prop({ required: true })
  unit: string; // 'lbs', 'units', 'cases', etc.

  @Prop()
  expiryDate?: Date;

  @Prop({ default: 'available' })
  status: string; // 'available', 'reserved', 'expired', 'distributed'

  @Prop()
  location: string;
}

export const InventoryItemSchema = SchemaFactory.createForClass(InventoryItem);

