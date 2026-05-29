import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from "typeorm";
import { FlowNode } from "./flow-node.entity";
import { FlowEdge } from "./flow-edge.entity";

@Entity("flows")
export class Flow {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ type: "text", nullable: true })
  description: string;

  @Column({ name: "is_template", default: false })
  isTemplate: boolean;

  @Column({ name: "is_enabled", default: true })
  isEnabled: boolean;

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt: Date;

  @OneToMany(() => FlowNode, (node) => node.flow, { cascade: true })
  nodes: FlowNode[];

  @OneToMany(() => FlowEdge, (edge) => edge.flow, { cascade: true })
  edges: FlowEdge[];
}
