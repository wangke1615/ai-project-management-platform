import { IsString, IsOptional, IsNumber, IsBoolean } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateSkillDto {
  @ApiProperty()
  @IsString()
  name: string;

  @IsString()
  category: string;

  @IsOptional()
  description?: string;

  @IsOptional()
  version?: string;

  @IsString()
  systemPrompt: string;

  @IsOptional()
  outputFormat?: string;

  @IsOptional()
  outputSchema?: string;

  @IsOptional()
  @IsNumber()
  temperature?: number;

  @IsOptional()
  @IsNumber()
  maxTokens?: number;

  @IsOptional()
  @IsNumber()
  timeout?: number;

  @IsOptional()
  @IsNumber()
  maxRetries?: number;

  @IsOptional()
  exampleInput?: string;

  @IsOptional()
  exampleOutput?: string;

  @IsOptional()
  dependencies?: string;
}

export class UpdateSkillDto {
  @IsOptional()
  name?: string;

  @IsOptional()
  category?: string;

  @IsOptional()
  description?: string;

  @IsOptional()
  systemPrompt?: string;

  @IsOptional()
  outputFormat?: string;

  @IsOptional()
  outputSchema?: string;

  @IsOptional()
  temperature?: number;

  @IsOptional()
  maxTokens?: number;

  @IsOptional()
  timeout?: number;

  @IsOptional()
  maxRetries?: number;

  @IsOptional()
  exampleInput?: string;

  @IsOptional()
  exampleOutput?: string;

  @IsOptional()
  dependencies?: string;

  @IsOptional()
  isEnabled?: boolean;
}
