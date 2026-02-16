import { IsString } from 'class-validator';

export class RunScenarioDto {
  @IsString()
  scenarioId: string;
}

