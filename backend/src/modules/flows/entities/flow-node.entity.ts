import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Flow } from "./flow.entity";

@Entity("flow_nodes")
export class FlowNode {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "flow_id" })
  flowId: number;

  @ManyToOne(() => Flow, (flow) => flow.nodes)
  @JoinColumn({ name: "flow_id" })
  flow: Flow;

  @Column()
  nodeId: string;

  @Column({ name: "node_type", length: 50 })
  nodeType: string; // start, agent, review, end

  @Column({ type: "text", nullable: true })
  config: string;

  @Column({ type: "real", default: 0 })
  positionX: number;

  @Column({ type: "real", default: 0 })
  positionY: number;

  @Column({ default: true })
  isEnabled: boolean;
}
