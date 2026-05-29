import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Agent } from "./entities/agent.entity";
import { AgentSkill } from "./entities/agent-skill.entity";
import { CreateAgentDto, UpdateAgentDto, AddSkillDto } from "./dto/agent.dto";

@Injectable()
export class AgentsService {
  constructor(
    @InjectRepository(Agent)
    private readonly agentRepository: Repository<Agent>,
    @InjectRepository(AgentSkill)
    private readonly agentSkillRepository: Repository<AgentSkill>,
  ) {}

  async create(dto: CreateAgentDto) {
    const agent = this.agentRepository.create(dto);
    return this.agentRepository.save(agent);
  }

  async findAll() {
    return this.agentRepository.find({ relations: ["model"], order: { createdAt: "DESC" } });
  }

  async findOne(id: number) {
    const agent = await this.agentRepository.findOne({ where: { id }, relations: ["model", "agentSkills", "agentSkills.skill"] });
    if (!agent) throw new NotFoundException("智能体不存在");
    return agent;
  }

  async update(id: number, dto: UpdateAgentDto) {
    await this.agentRepository.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const agent = await this.findOne(id);
    await this.agentRepository.remove(agent);
    return { message: "智能体已删除" };
  }

  async addSkill(agentId: number, dto: AddSkillDto) {
    await this.findOne(agentId);
    const link = this.agentSkillRepository.create({ agentId, ...dto });
    return this.agentSkillRepository.save(link);
  }

  async removeSkill(agentSkillId: number) {
    await this.agentSkillRepository.delete(agentSkillId);
    return { message: "技能已移除" };
  }

  async getAgentSkills(agentId: number) {
    return this.agentSkillRepository.find({
      where: { agentId },
      relations: ["skill"],
      order: { executionOrder: "ASC" },
    });
  }
}
