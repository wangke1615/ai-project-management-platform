import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { Agent } from "./agent.entity";
import { Skill } from "../../skills/entities/skill.entity";

@Entity("agent_skills")
export class AgentSkill {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "agent_id" })
  agentId: number;

  @Column({ name: "skill_id" })
  skillId: number;

  @ManyToOne(() => Agent, (agent) => agent.agentSkills, { onDelete: "CASCADE" })
  @JoinColumn({ name: "agent_id" })
  agent: Agent;

  @ManyToOne(() => Skill, { onDelete: "CASCADE" })
  @JoinColumn({ name: "skill_id" })
  skill: Skill;

  @Column({ name: "execution_order", default: 0 })
  executionOrder: number;

  @Column({ name: "is_enabled", default: true })
  isEnabled: boolean;

  @Column({ type: "real", nullable: true })
  temperature?: number;

  @Column({ name: "max_tokens", nullable: true })
  maxTokens?: number;

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;
}
