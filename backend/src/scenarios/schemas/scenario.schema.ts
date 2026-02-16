import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ScenarioDocument = Scenario & Document;

@Schema({ timestamps: true })
export class Scenario {
  _id?: Types.ObjectId;
  @Prop({ required: true })
  name: string;

  @Prop()
  description: string;

  @Prop({ required: true })
  regionId: string;

  @Prop({ type: Object })
  parameters: {
    demandMultiplier?: number;
    inventoryAdjustment?: number;
    weatherImpact?: number;
    economicImpact?: number;
  };

  @Prop({ type: Object })
  results: {
    predictedDemand?: number;
    inventoryGap?: number;
    recommendations?: string[];
  };

  @Prop({ default: 'draft' })
  status: string; // 'draft', 'running', 'completed', 'archived'

  @Prop()
  createdBy: string;
}

export const ScenarioSchema = SchemaFactory.createForClass(Scenario);

