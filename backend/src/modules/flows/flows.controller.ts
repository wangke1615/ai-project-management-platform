import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiBearerAuth } from "@nestjs/swagger";
import { FlowsService } from "./flows.service";
import { CreateFlowDto, UpdateFlowDto } from "./dto/flow.dto";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";

@ApiTags("流程编排")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller("flows")
export class FlowsController {
  constructor(private readonly flowsService: FlowsService) {}

  @Post()
  @ApiOperation({ summary: "创建流程" })
  create(@Body() dto: CreateFlowDto) { return this.flowsService.create(dto); }

  @Get()
  @ApiOperation({ summary: "获取所有流程" })
  findAll() { return this.flowsService.findAll(); }

  @Get(":id")
  @ApiOperation({ summary: "获取流程详情" })
  findOne(@Param("id") id: number) { return this.flowsService.findOne(+id); }

  @Put(":id")
  @ApiOperation({ summary: "更新流程" })
  update(@Param("id") id: number, @Body() dto: UpdateFlowDto) { return this.flowsService.update(+id, dto); }

  @Delete(":id")
  @ApiOperation({ summary: "删除流程" })
  remove(@Param("id") id: number) { return this.flowsService.remove(+id); }
}
