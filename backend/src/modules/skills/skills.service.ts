import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Skill } from "./entities/skill.entity";
import { CreateSkillDto, UpdateSkillDto } from "./dto/skill.dto";

@Injectable()
export class SkillsService {
  constructor(
    @InjectRepository(Skill)
    private readonly skillRepository: Repository<Skill>,
  ) {}

  async create(dto: CreateSkillDto) {
    const skill = this.skillRepository.create(dto);
    return this.skillRepository.save(skill);
  }

  async findAll() {
    return this.skillRepository.find({ order: { category: "ASC", name: "ASC" } });
  }

  async findOne(id: number) {
    const skill = await this.skillRepository.findOne({ where: { id } });
    if (!skill) throw new NotFoundException("技能不存在");
    return skill;
  }

  async update(id: number, dto: UpdateSkillDto) {
    await this.skillRepository.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const skill = await this.findOne(id);
    await this.skillRepository.remove(skill);
    return { message: "技能已删除" };
  }
}
