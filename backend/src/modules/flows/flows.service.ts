import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Flow } from "./entities/flow.entity";
import { FlowNode } from "./entities/flow-node.entity";
import { FlowEdge } from "./entities/flow-edge.entity";
import { CreateFlowDto, UpdateFlowDto } from "./dto/flow.dto";

@Injectable()
export class FlowsService {
  constructor(
    @InjectRepository(Flow)
    private readonly flowRepository: Repository<Flow>,
    @InjectRepository(FlowNode)
    private readonly nodeRepository: Repository<FlowNode>,
    @InjectRepository(FlowEdge)
    private readonly edgeRepository: Repository<FlowEdge>,
  ) {}

  async create(dto: CreateFlowDto) {
    const { nodes, edges, ...flowData } = dto;
    const flow = this.flowRepository.create(flowData);
    const saved = await this.flowRepository.save(flow);

    if (nodes) {
      const nodeEntities = nodes.map((n) => this.nodeRepository.create({ ...n, flowId: saved.id }));
      await this.nodeRepository.save(nodeEntities);
    }
    if (edges) {
      const edgeEntities = edges.map((e) => this.edgeRepository.create({ ...e, flowId: saved.id }));
      await this.edgeRepository.save(edgeEntities);
    }

    return this.findOne(saved.id);
  }

  async findAll() {
    return this.flowRepository.find({ order: { createdAt: "DESC" } });
  }

  async findOne(id: number) {
    const flow = await this.flowRepository.findOne({
      where: { id },
      relations: ["nodes", "edges"],
    });
    if (!flow) throw new NotFoundException("流程不存在");
    return flow;
  }

  async update(id: number, dto: UpdateFlowDto) {
    const { nodes, edges, ...flowData } = dto;
    await this.flowRepository.update(id, flowData);

    if (nodes) {
      await this.nodeRepository.delete({ flowId: id });
      const nodeEntities = nodes.map((n) => this.nodeRepository.create({ ...n, flowId: id }));
      await this.nodeRepository.save(nodeEntities);
    }
    if (edges) {
      await this.edgeRepository.delete({ flowId: id });
      const edgeEntities = edges.map((e) => this.edgeRepository.create({ ...e, flowId: id }));
      await this.edgeRepository.save(edgeEntities);
    }

    return this.findOne(id);
  }

  async remove(id: number) {
    const flow = await this.findOne(id);
    await this.flowRepository.remove(flow);
    return { message: "流程已删除" };
  }
}
