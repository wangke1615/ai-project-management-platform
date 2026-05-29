import { Controller, Post, Body, UseGuards } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiBearerAuth } from "@nestjs/swagger";
import { ModelBridgeService } from "./model-bridge.service";
import { ModelChatDto, ModelTestDto } from "./dto/model-bridge.dto";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";

@ApiTags("模型调用")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller("model")
export class ModelBridgeController {
  constructor(private readonly bridgeService: ModelBridgeService) {}

  @Post("chat")
  @ApiOperation({ summary: "调用模型对话" })
  chat(@Body() dto: ModelChatDto) { return this.bridgeService.chat(dto); }

  @Post("test")
  @ApiOperation({ summary: "测试模型连通性" })
  test(@Body() dto: ModelTestDto) { return this.bridgeService.testConnection(dto.modelId); }
}
