import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type RedistributionDocument = Redistribution & Document;

@Schema({ timestamps: true })
export class Redistribution {
  _id?: Types.ObjectId;
  @Prop({ required: true })
  fromRegionId: string;

  @Prop({ required: true })
  toRegionId: string;

  @Prop({ required: true })
  itemId: string;

  @Prop({ required: true })
  quantity: number;

  @Prop()
  reason: string;

  @Prop({ default: 'suggested' })
  status: string; // 'suggested', 'approved', 'in-transit', 'completed', 'rejected'

  @Prop()
  priority: number; // 1-10, higher is more urgent

  @Prop()
  estimatedDeliveryDate?: Date;

  @Prop()
  actualDeliveryDate?: Date;
}

export const RedistributionSchema = SchemaFactory.createForClass(Redistribution);

