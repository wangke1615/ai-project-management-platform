import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Model } from "../database/entities/model.entity";
import { ModelCallLog } from "../database/entities/model-call-log.entity";
import { ModelChatDto, ModelTestDto } from "./dto/model-bridge.dto";
import { OpenAI } from "openai";

@Injectable()
export class ModelBridgeService {
  constructor(
    @InjectRepository(Model)
    private readonly modelRepository: Repository<Model>,
    @InjectRepository(ModelCallLog)
    private readonly logRepository: Repository<ModelCallLog>,
  ) {}

  async chat(dto: ModelChatDto) {
    const model = await this.modelRepository.findOne({ where: { id: dto.modelId } });
    if (!model) throw new NotFoundException("模型不存在");
    if (!model.isEnabled) throw new Error("模型已禁用");

    const startTime = Date.now();
    try {
      const client = new OpenAI({
        apiKey: model.apiKey || "dummy",
        baseURL: model.baseUrl || "http://localhost:11434/v1",
      });

      const response = await client.chat.completions.create({
        model: model.modelIdentifier,
        messages: [
          { role: "system", content: dto.systemPrompt },
          { role: "user", content: dto.userPrompt },
        ],
        temperature: dto.temperature ?? model.temperature,
        max_tokens: model.maxTokens,
        top_p: model.topP,
        stream: dto.stream ?? model.streamEnabled,
      });

      const duration = Date.now() - startTime;
      const content = response.choices[0]?.message?.content || "";

      // Update stats
      await this.modelRepository.update(model.id, {
        todayCalls: () => "today_calls + 1",
        totalCalls: () => "total_calls + 1",
        lastCallAt: new Date(),
      });

      // Log
      await this.logRepository.save({
        modelId: model.id,
        systemPrompt: dto.systemPrompt,
        userPrompt: dto.userPrompt,
        response: content,
        isSuccess: true,
        durationMs: duration,
      });

      return { success: true, content, duration };
    } catch (error: any) {
      const duration = Date.now() - startTime;
      await this.logRepository.save({
        modelId: model.id,
        systemPrompt: dto.systemPrompt,
        userPrompt: dto.userPrompt,
        isSuccess: false,
        errorMessage: error.message,
        durationMs: duration,
      });
      throw error;
    }
  }

  async testConnection(modelId: number) {
    const model = await this.modelRepository.findOne({ where: { id: modelId } });
    if (!model) throw new NotFoundException("模型不存在");

    const startTime = Date.now();
    try {
      const client = new OpenAI({
        apiKey: model.apiKey || "dummy",
        baseURL: model.baseUrl || "http://localhost:11434/v1",
      });

      const response = await client.chat.completions.create({
        model: model.modelIdentifier,
        messages: [{ role: "user", content: "请回复'测试成功'" }],
        max_tokens: 20,
      });

      const duration = Date.now() - startTime;
      await this.modelRepository.update(modelId, {
        testStatus: "success",
        lastTestAt: new Date(),
      });

      return {
        success: true,
        message: "模型连通正常",
        response: response.choices[0]?.message?.content,
        duration,
      };
    } catch (error: any) {
      const duration = Date.now() - startTime;
      let errorMessage = "连接失败";
      if (error.status === 401) errorMessage = "API Key无效";
      else if (error.status === 404) errorMessage = "模型标识错误";
      else if (error.code === "ECONNREFUSED") errorMessage = "服务无法连接";

      await this.modelRepository.update(modelId, {
        testStatus: "failed",
        lastTestAt: new Date(),
      });

      return { success: false, message: errorMessage, error: error.message, duration };
    }
  }
}
