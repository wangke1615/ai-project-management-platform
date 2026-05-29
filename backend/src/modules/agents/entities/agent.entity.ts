import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, OneToMany } from "typeorm";
import { Model } from "../../../database/entities/model.entity";
import { AgentSkill } from "./agent-skill.entity";

@Entity("agents")
export class Agent {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ length: 50 })
  category: string;

  @Column({ type: "text", nullable: true })
  description: string;

  @Column({ name: "model_id" })
  modelId: number;

  @ManyToOne(() => Model, (model) => model.agents)
  @JoinColumn({ name: "model_id" })
  model: Model;

  @Column({ name: "system_prompt", type: "text" })
  systemPrompt: string;

  @Column({ name: "context_inherit", default: true })
  contextInherit: boolean;

  @Column({ name: "max_context_length", default: 4096 })
  maxContextLength: number;

  @Column({ name: "output_format", default: "markdown" })
  outputFormat: string;

  @Column({ name: "is_enabled", default: true })
  isEnabled: boolean;

  @Column({ name: "is_template", default: false })
  isTemplate: boolean;

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt: Date;

  @OneToMany(() => AgentSkill, (as) => as.agent)
  agentSkills: AgentSkill[];
}
