import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiBearerAuth } from "@nestjs/swagger";
import { AgentsService } from "./agents.service";
import { CreateAgentDto, UpdateAgentDto, AddSkillDto } from "./dto/agent.dto";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";

@ApiTags("智能体管理")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller("agents")
export class AgentsController {
  constructor(private readonly agentsService: AgentsService) {}

  @Post()
  @ApiOperation({ summary: "创建智能体" })
  create(@Body() dto: CreateAgentDto) { return this.agentsService.create(dto); }

  @Get()
  @ApiOperation({ summary: "获取所有智能体" })
  findAll() { return this.agentsService.findAll(); }

  @Get(":id")
  @ApiOperation({ summary: "获取智能体详情" })
  findOne(@Param("id") id: number) { return this.agentsService.findOne(+id); }

  @Put(":id")
  @ApiOperation({ summary: "更新智能体" })
  update(@Param("id") id: number, @Body() dto: UpdateAgentDto) { return this.agentsService.update(+id, dto); }

  @Delete(":id")
  @ApiOperation({ summary: "删除智能体" })
  remove(@Param("id") id: number) { return this.agentsService.remove(+id); }

  @Post(":id/skills")
  @ApiOperation({ summary: "为智能体添加技能" })
  addSkill(@Param("id") id: number, @Body() dto: AddSkillDto) { return this.agentsService.addSkill(+id, dto); }

  @Get(":id/skills")
  @ApiOperation({ summary: "获取智能体技能列表" })
  getSkills(@Param("id") id: number) { return this.agentsService.getAgentSkills(+id); }

  @Delete("skills/:skillId")
  @ApiOperation({ summary: "移除智能体技能" })
  removeSkill(@Param("skillId") skillId: number) { return this.agentsService.removeSkill(+skillId); }
}
