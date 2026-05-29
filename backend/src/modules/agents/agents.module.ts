import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Agent } from "./entities/agent.entity";
import { AgentSkill } from "./entities/agent-skill.entity";
import { AgentsService } from "./agents.service";
import { AgentsController } from "./agents.controller";

@Module({
  imports: [TypeOrmModule.forFeature([Agent, AgentSkill])],
  controllers: [AgentsController],
  providers: [AgentsService],
  exports: [AgentsService],
})
export class AgentsModule {}
