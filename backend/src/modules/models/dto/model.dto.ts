import { IsString, IsOptional, IsNumber, IsBoolean, IsArray, Min, Max } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateModelDto {
  @ApiProperty({ description: "模型名称" })
  @IsString()
  name: string;

  @ApiProperty({ description: "模型标识" })
  @IsString()
  modelIdentifier: string;

  @ApiProperty({ description: "模型厂商" })
  @IsString()
  provider: string;

  @ApiProperty({ description: "用途标签" })
  @IsOptional()
  @IsArray()
  usageTags?: string[];

  @IsOptional()
  description?: string;

  @IsOptional()
  @IsString()
  apiKey?: string;

  @IsOptional()
  @IsString()
  baseUrl?: string;

  @IsOptional()
  @IsString()
  localUrl?: string;

  @IsOptional()
  @IsNumber()
  timeout?: number;

  @IsOptional()
  @IsNumber()
  maxRetries?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(2)
  temperature?: number;

  @IsOptional()
  @IsNumber()
  topP?: number;

  @IsOptional()
  @IsNumber()
  maxTokens?: number;
}

export class UpdateModelDto {
  @IsOptional()
  name?: string;

  @IsOptional()
  provider?: string;

  @IsOptional()
  usageTags?: string[];

  @IsOptional()
  description?: string;

  @IsOptional()
  apiKey?: string;

  @IsOptional()
  baseUrl?: string;

  @IsOptional()
  localUrl?: string;

  @IsOptional()
  timeout?: number;

  @IsOptional()
  maxRetries?: number;

  @IsOptional()
  temperature?: number;

  @IsOptional()
  topP?: number;

  @IsOptional()
  maxTokens?: number;

  @IsOptional()
  isEnabled?: boolean;

  @IsOptional()
  isDefault?: boolean;
}

export class TestModelDto {
  @ApiProperty({ description: "模型ID" })
  @IsNumber()
  modelId: number;
}
