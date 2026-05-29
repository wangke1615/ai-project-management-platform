import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity("skills")
export class Skill {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ length: 50 })
  category: string;

  @Column({ type: "text", nullable: true })
  description: string;

  @Column({ default: "1.0.0" })
  version: string;

  @Column({ name: "system_prompt", type: "text" })
  systemPrompt: string;

  @Column({ name: "output_format", default: "markdown" })
  outputFormat: string;

  @Column({ name: "output_schema", type: "text", nullable: true })
  outputSchema: string;

  @Column({ type: "real", nullable: true })
  temperature?: number;

  @Column({ name: "max_tokens", nullable: true })
  maxTokens?: number;

  @Column({ default: 30 })
  timeout: number;

  @Column({ name: "max_retries", default: 2 })
  maxRetries: number;

  @Column({ name: "example_input", type: "text", nullable: true })
  exampleInput: string;

  @Column({ name: "example_output", type: "text", nullable: true })
  exampleOutput: string;

  @Column({ type: "text", nullable: true })
  dependencies: string;

  @Column({ name: "is_enabled", default: true })
  isEnabled: boolean;

  @Column({ name: "is_builtin", default: false })
  isBuiltin: boolean;

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt: Date;
}
