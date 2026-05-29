import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Model } from "../database/entities/model.entity";
import { ModelCallLog } from "../database/entities/model-call-log.entity";
import { ModelBridgeService } from "./model-bridge.service";
import { ModelBridgeController } from "./model-bridge.controller";

@Module({
  imports: [TypeOrmModule.forFeature([Model, ModelCallLog])],
  controllers: [ModelBridgeController],
  providers: [ModelBridgeService],
  exports: [ModelBridgeService],
})
export class ModelBridgeModule {}
