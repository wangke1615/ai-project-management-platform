import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ConfigModule } from "@nestjs/config";
import { AuthModule } from "./modules/auth/auth.module";
import { ModelsModule } from "./modules/models/models.module";
import { AgentsModule } from "./modules/agents/agents.module";
import { SkillsModule } from "./modules/skills/skills.module";
import { FlowsModule } from "./modules/flows/flows.module";
import { ProjectsModule } from "./modules/projects/projects.module";
import { ModelBridgeModule } from "./modules/model-bridge/model-bridge.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ".env",
    }),
    TypeOrmModule.forRoot({
      type: "sqlite",
      database: process.env.DB_PATH || "data/pms.db",
      entities: [__dirname + "/**/*.entity{.ts,.js}"],
      synchronize: true,
      logging: process.env.NODE_ENV === "development",
    }),
    AuthModule,
    ModelsModule,
    AgentsModule,
    SkillsModule,
    FlowsModule,
    ProjectsModule,
    ModelBridgeModule,
  ],
})
export class AppModule {}
