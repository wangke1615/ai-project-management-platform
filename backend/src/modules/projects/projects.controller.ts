import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiBearerAuth } from "@nestjs/swagger";
import { ProjectsService } from "./projects.service";
import { CreateProjectDto, UpdateProjectDto } from "./dto/project.dto";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";

@ApiTags("项目执行")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller("projects")
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Post()
  @ApiOperation({ summary: "创建项目" })
  create(@Body() dto: CreateProjectDto) { return this.projectsService.create(dto); }

  @Get()
  @ApiOperation({ summary: "获取所有项目" })
  findAll() { return this.projectsService.findAll(); }

  @Get(":id")
  @ApiOperation({ summary: "获取项目详情" })
  findOne(@Param("id") id: number) { return this.projectsService.findOne(+id); }

  @Put(":id")
  @ApiOperation({ summary: "更新项目" })
  update(@Param("id") id: number, @Body() dto: UpdateProjectDto) { return this.projectsService.update(+id, dto); }

  @Delete(":id")
  @ApiOperation({ summary: "删除项目" })
  remove(@Param("id") id: number) { return this.projectsService.remove(+id); }

  @Post(":id/start")
  @ApiOperation({ summary: "启动项目执行" })
  start(@Param("id") id: number) { return this.projectsService.start(+id); }

  @Post(":id/pause")
  @ApiOperation({ summary: "暂停项目执行" })
  pause(@Param("id") id: number) { return this.projectsService.pause(+id); }

  @Get(":id/files")
  @ApiOperation({ summary: "获取项目文件列表" })
  getFiles(@Param("id") id: number) { return this.projectsService.getFiles(+id); }
}
