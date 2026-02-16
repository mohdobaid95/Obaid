import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ForecastDocument = Forecast & Document;

@Schema({ timestamps: true })
export class Forecast {
  _id?: Types.ObjectId;
  @Prop({ required: true })
  regionId: string;

  @Prop({ required: true })
  regionCode: string;

  @Prop({ required: true })
  forecastDate: Date;

  @Prop({ required: true })
  targetDate: Date;

  @Prop({ required: true })
  predictedDemand: number;

  @Prop({ type: [Number] })
  confidenceInterval: number[];

  @Prop()
  modelType: string; // 'prophet' or 'xgboost'

  @Prop({ type: Object })
  features: {
    historicalAverage?: number;
    seasonality?: number;
    economicIndicators?: number;
    weatherFactors?: number;
  };

  @Prop({ default: 'pending' })
  status: string; // 'pending', 'active', 'expired'
}

export const ForecastSchema = SchemaFactory.createForClass(Forecast);

