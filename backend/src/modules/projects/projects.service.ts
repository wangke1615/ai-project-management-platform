import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Project } from "./entities/project.entity";
import { ProjectStep } from "./entities/project-step.entity";
import { ProjectFile } from "./entities/project-file.entity";
import { CreateProjectDto, UpdateProjectDto } from "./dto/project.dto";

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private readonly projectRepository: Repository<Project>,
    @InjectRepository(ProjectStep)
    private readonly stepRepository: Repository<ProjectStep>,
    @InjectRepository(ProjectFile)
    private readonly fileRepository: Repository<ProjectFile>,
  ) {}

  async create(dto: CreateProjectDto) {
    const project = this.projectRepository.create(dto);
    return this.projectRepository.save(project);
  }

  async findAll() {
    return this.projectRepository.find({ order: { createdAt: "DESC" } });
  }

  async findOne(id: number) {
    const project = await this.projectRepository.findOne({
      where: { id },
      relations: ["steps", "files"],
    });
    if (!project) throw new NotFoundException("项目不存在");
    return project;
  }

  async update(id: number, dto: UpdateProjectDto) {
    await this.projectRepository.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const project = await this.findOne(id);
    await this.projectRepository.remove(project);
    return { message: "项目已删除" };
  }

  async start(id: number) {
    await this.projectRepository.update(id, { status: "running" });
    return this.findOne(id);
  }

  async pause(id: number) {
    await this.projectRepository.update(id, { status: "paused" });
    return this.findOne(id);
  }

  async getFiles(id: number) {
    return this.fileRepository.find({ where: { projectId: id }, order: { createdAt: "ASC" } });
  }

  async addFile(projectId: number, fileData: { fileName: string; filePath: string; content?: string; fileType: string; fileSize: number }) {
    const file = this.fileRepository.create({ projectId, ...fileData });
    return this.fileRepository.save(file);
  }
}
