import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { Model } from "./model.entity";

@Entity("model_call_logs")
export class ModelCallLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "model_id" })
  modelId: number;

  @ManyToOne(() => Model, (model) => model.callLogs)
  @JoinColumn({ name: "model_id" })
  model: Model;

  @Column({ name: "system_prompt", type: "text" })
  systemPrompt: string;

  @Column({ name: "user_prompt", type: "text" })
  userPrompt: string;

  @Column({ type: "text", nullable: true })
  response: string;

  @Column({ name: "is_success", default: true })
  isSuccess: boolean;

  @Column({ name: "error_message", type: "text", nullable: true })
  errorMessage: string;

  @Column({ name: "duration_ms", nullable: true })
  durationMs: number;

  @Column({ name: "input_tokens", nullable: true })
  inputTokens: number;

  @Column({ name: "output_tokens", nullable: true })
  outputTokens: number;

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;
}
