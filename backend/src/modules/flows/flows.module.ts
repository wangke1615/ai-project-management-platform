import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Flow } from "./entities/flow.entity";
import { FlowNode } from "./entities/flow-node.entity";
import { FlowEdge } from "./entities/flow-edge.entity";
import { FlowsService } from "./flows.service";
import { FlowsController } from "./flows.controller";

@Module({
  imports: [TypeOrmModule.forFeature([Flow, FlowNode, FlowEdge])],
  controllers: [FlowsController],
  providers: [FlowsService],
  exports: [FlowsService],
})
export class FlowsModule {}
