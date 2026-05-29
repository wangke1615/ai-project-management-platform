import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiBearerAuth } from "@nestjs/swagger";
import { ModelsService } from "./models.service";
import { CreateModelDto, UpdateModelDto, TestModelDto } from "./dto/model.dto";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";

@ApiTags("大模型管理")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller("models")
export class ModelsController {
  constructor(private readonly modelsService: ModelsService) {}

  @Post()
  @ApiOperation({ summary: "创建模型" })
  create(@Body() dto: CreateModelDto) { return this.modelsService.create(dto); }

  @Get()
  @ApiOperation({ summary: "获取所有模型" })
  findAll() { return this.modelsService.findAll(); }

  @Get(":id")
  @ApiOperation({ summary: "获取模型详情" })
  findOne(@Param("id") id: number) { return this.modelsService.findOne(+id); }

  @Put(":id")
  @ApiOperation({ summary: "更新模型" })
  update(@Param("id") id: number, @Body() dto: UpdateModelDto) { return this.modelsService.update(+id, dto); }

  @Delete(":id")
  @ApiOperation({ summary: "删除模型" })
  remove(@Param("id") id: number) { return this.modelsService.remove(+id); }

  @Put(":id/toggle")
  @ApiOperation({ summary: "启用/禁用模型" })
  toggle(@Param("id") id: number) { return this.modelsService.toggleEnabled(+id); }

  @Post("test")
  @ApiOperation({ summary: "测试模型连通性" })
  test(@Body() dto: TestModelDto) { return this.modelsService.testConnection(dto.modelId); }
}
