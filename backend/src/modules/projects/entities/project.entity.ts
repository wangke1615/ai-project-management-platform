import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from "typeorm";
import { ProjectStep } from "./project-step.entity";
import { ProjectFile } from "./project-file.entity";

@Entity("projects")
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ type: "text", nullable: true })
  description: string;

  @Column({ name: "flow_id", nullable: true })
  flowId: number;

  @Column({ default: "pending" })
  status: string; // pending, running, completed, failed, paused

  @Column({ name: "current_step_id", nullable: true })
  currentStepId: number;

  @Column({ name: "total_steps", default: 0 })
  totalSteps: number;

  @Column({ name: "completed_steps", default: 0 })
  completedSteps: number;

  @Column({ type: "text", nullable: true })
  config: string;

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt: Date;

  @OneToMany(() => ProjectStep, (step) => step.project)
  steps: ProjectStep[];

  @OneToMany(() => ProjectFile, (file) => file.project)
  files: ProjectFile[];
}
