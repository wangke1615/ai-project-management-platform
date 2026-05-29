import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Flow } from "./flow.entity";

@Entity("flow_edges")
export class FlowEdge {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "flow_id" })
  flowId: number;

  @ManyToOne(() => Flow, (flow) => flow.edges)
  @JoinColumn({ name: "flow_id" })
  flow: Flow;

  @Column({ name: "edge_id" })
  edgeId: string;

  @Column({ name: "source_node_id" })
  sourceNodeId: string;

  @Column({ name: "target_node_id" })
  targetNodeId: string;

  @Column({ nullable: true })
  condition: string;
}
