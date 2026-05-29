import { IsString, IsOptional, IsNumber, IsBoolean } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class ModelChatDto {
  @ApiProperty({ description: "模型ID" })
  @IsNumber()
  modelId: number;

  @ApiProperty({ description: "系统提示词" })
  @IsString()
  systemPrompt: string;

  @ApiProperty({ description: "用户输入" })
  @IsString()
  userPrompt: string;

  @IsOptional()
  @IsNumber()
  temperature?: number;

  @IsOptional()
  @IsBoolean()
  stream?: boolean;
}

export class ModelTestDto {
  @ApiProperty({ description: "模型ID" })
  @IsNumber()
  modelId: number;
}
