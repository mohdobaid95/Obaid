import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type RegionDocument = Region & Document;

@Schema({ timestamps: true })
export class Region {
  _id?: Types.ObjectId;
  @Prop({ required: true, unique: true })
  code: string;

  @Prop({ required: true })
  name: string;

  @Prop()
  state: string;

  @Prop()
  population: number;

  @Prop()
  povertyRate: number;

  @Prop({ type: Object })
  coordinates: {
    lat: number;
    lng: number;
  };

  @Prop({ default: true })
  active: boolean;
}

export const RegionSchema = SchemaFactory.createForClass(Region);

