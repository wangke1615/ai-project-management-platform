import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { Project } from "./project.entity";

@Entity("project_steps")
export class ProjectStep {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "project_id" })
  projectId: number;

  @ManyToOne(() => Project, (project) => project.steps)
  @JoinColumn({ name: "project_id" })
  project: Project;

  @Column({ name: "node_id", nullable: true })
  nodeId: string;

  @Column({ name: "step_name", length: 100 })
  stepName: string;

  @Column({ name: "step_type", length: 50 })
  stepType: string;

  @Column({ default: "pending" })
  status: string; // pending, running, completed, failed, skipped

  @Column({ type: "text", nullable: true })
  input: string;

  @Column({ type: "text", nullable: true })
  output: string;

  @Column({ type: "text", nullable: true })
  error: string;

  @Column({ name: "started_at", nullable: true })
  startedAt: Date;

  @Column({ name: "completed_at", nullable: true })
  completedAt: Date;

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;
}
