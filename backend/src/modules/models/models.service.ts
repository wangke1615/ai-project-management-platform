import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Model } from "../database/entities/model.entity";
import { CreateModelDto, UpdateModelDto } from "./dto/model.dto";

@Injectable()
export class ModelsService {
  constructor(
    @InjectRepository(Model)
    private readonly modelRepository: Repository<Model>,
  ) {}

  async create(dto: CreateModelDto) {
    const model = this.modelRepository.create(dto);
    return this.modelRepository.save(model);
  }

  async findAll() {
    return this.modelRepository.find({ order: { createdAt: "DESC" } });
  }

  async findOne(id: number) {
    const model = await this.modelRepository.findOne({ where: { id } });
    if (!model) throw new NotFoundException("模型不存在");
    return model;
  }

  async update(id: number, dto: UpdateModelDto) {
    await this.modelRepository.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const model = await this.findOne(id);
    await this.modelRepository.remove(model);
    return { message: "模型已删除" };
  }

  async toggleEnabled(id: number) {
    const model = await this.findOne(id);
    model.isEnabled = !model.isEnabled;
    return this.modelRepository.save(model);
  }

  async testConnection(id: number) {
    const model = await this.modelRepository.findOne({ where: { id } });
    if (!model) throw new NotFoundException("模型不存在");
    // TODO: implement actual API call test
    return { success: true, message: "测试成功", duration: 0 };
  }
}
