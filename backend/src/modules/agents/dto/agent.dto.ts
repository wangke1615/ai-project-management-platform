import { IsString, IsOptional, IsNumber, IsBoolean } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateAgentDto {
  @ApiProperty()
  @IsString()
  name: string;

  @IsString()
  category: string;

  @IsOptional()
  description?: string;

  @IsNumber()
  modelId: number;

  @IsString()
  systemPrompt: string;

  @IsOptional()
  contextInherit?: boolean;

  @IsOptional()
  @IsNumber()
  maxContextLength?: number;

  @IsOptional()
  outputFormat?: string;
}

export class UpdateAgentDto {
  @IsOptional()
  name?: string;

  @IsOptional()
  category?: string;

  @IsOptional()
  description?: string;

  @IsOptional()
  @IsNumber()
  modelId?: number;

  @IsOptional()
  systemPrompt?: string;

  @IsOptional()
  contextInherit?: boolean;

  @IsOptional()
  @IsNumber()
  maxContextLength?: number;

  @IsOptional()
  outputFormat?: string;

  @IsOptional()
  isEnabled?: boolean;
}

export class AddSkillDto {
  @IsNumber()
  skillId: number;

  @IsOptional()
  @IsNumber()
  executionOrder?: number;

  @IsOptional()
  temperature?: number;

  @IsOptional()
  @IsNumber()
  maxTokens?: number;
}
