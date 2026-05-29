import { IsString, IsOptional, IsNumber } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateProjectDto {
  @ApiProperty()
  @IsString()
  name: string;

  @IsOptional()
  description?: string;

  @IsOptional()
  @IsNumber()
  flowId?: number;

  @IsOptional()
  config?: string;
}

export class UpdateProjectDto {
  @IsOptional()
  name?: string;

  @IsOptional()
  description?: string;

  @IsOptional()
  status?: string;

  @IsOptional()
  config?: string;
}
