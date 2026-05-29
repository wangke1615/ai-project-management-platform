import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from "typeorm";
import { Agent } from "../modules/agents/entities/agent.entity";
import { ModelCallLog } from "./model-call-log.entity";

@Entity("models")
export class Model {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ name: "model_identifier", length: 100 })
  modelIdentifier: string;

  @Column({ length: 50 })
  provider: string;

  @Column({ name: "usage_tags", type: "simple-array", nullable: true })
  usageTags: string[];

  @Column({ type: "text", nullable: true })
  description: string;

  // 接入配置
  @Column({ name: "api_key", type: "text", nullable: true, select: false })
  apiKey: string;

  @Column({ name: "base_url", length: 255, nullable: true })
  baseUrl: string;

  @Column({ name: "local_url", length: 255, nullable: true })
  localUrl: string;

  @Column({ default: 10 })
  timeout: number;

  @Column({ name: "max_retries", default: 3 })
  maxRetries: number;

  // 调用参数
  @Column({ type: "real", default: 0.7 })
  temperature: number;

  @Column({ name: "top_p", type: "real", default: 1.0 })
  topP: number;

  @Column({ name: "max_tokens", default: 4096 })
  maxTokens: number;

  @Column({ name: "presence_penalty", type: "real", default: 0.0 })
  presencePenalty: number;

  @Column({ name: "frequency_penalty", type: "real", default: 0.0 })
  frequencyPenalty: number;

  @Column({ name: "stream_enabled", default: false })
  streamEnabled: boolean;

  // 状态与统计
  @Column({ name: "is_enabled", default: true })
  isEnabled: boolean;

  @Column({ name: "is_default", default: false })
  isDefault: boolean;

  @Column({ name: "test_status", nullable: true })
  testStatus: string;

  @Column({ name: "last_test_at", nullable: true })
  lastTestAt: Date;

  @Column({ name: "today_calls", default: 0 })
  todayCalls: number;

  @Column({ name: "total_calls", default: 0 })
  totalCalls: number;

  @Column({ name: "last_call_at", nullable: true })
  lastCallAt: Date;

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt: Date;

  @OneToMany(() => Agent, (agent) => agent.model)
  agents: Agent[];

  @OneToMany(() => ModelCallLog, (log) => log.model)
  callLogs: ModelCallLog[];
}
