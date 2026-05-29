import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiBearerAuth } from "@nestjs/swagger";
import { SkillsService } from "./skills.service";
import { CreateSkillDto, UpdateSkillDto } from "./dto/skill.dto";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";

@ApiTags("技能管理")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller("skills")
export class SkillsController {
  constructor(private readonly skillsService: SkillsService) {}

  @Post()
  @ApiOperation({ summary: "创建技能" })
  create(@Body() dto: CreateSkillDto) { return this.skillsService.create(dto); }

  @Get()
  @ApiOperation({ summary: "获取所有技能" })
  findAll() { return this.skillsService.findAll(); }

  @Get(":id")
  @ApiOperation({ summary: "获取技能详情" })
  findOne(@Param("id") id: number) { return this.skillsService.findOne(+id); }

  @Put(":id")
  @ApiOperation({ summary: "更新技能" })
  update(@Param("id") id: number, @Body() dto: UpdateSkillDto) { return this.skillsService.update(+id, dto); }

  @Delete(":id")
  @ApiOperation({ summary: "删除技能" })
  remove(@Param("id") id: number) { return this.skillsService.remove(+id); }
}
