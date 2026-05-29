# AI项目开发平台 - 后端接口设计文档（Node.js + NestJS 版）

**文档版本**：V1.1  
**创建日期**：2026年03月26日  
**创建人**：小文（产品经理）  
**审核人**：小武（后端开发）  
**更新说明**：根据小武建议，从 Python FastAPI 调整为 Node.js + NestJS

---

## 一、技术栈

### 后端框架
- **Node.js 20+**（LTS 版本）
- **NestJS 10+**：企业级 Node.js 框架
- **TypeScript 5.0+**：类型安全
- **TypeORM 0.3+**：ORM 框架（或 Prisma）
- **SQLite**：轻量级数据库（个人版）
- **class-validator**：数据验证
- **class-transformer**：数据转换

### 核心依赖
```json
{
  "dependencies": {
    "@nestjs/core": "^10.0.0",
    "@nestjs/common": "^10.0.0",
    "@nestjs/platform-express": "^10.0.0",
    "@nestjs/typeorm": "^10.0.0",
    "@nestjs/jwt": "^10.0.0",
    "@nestjs/passport": "^10.0.0",
    "@nestjs/swagger": "^7.0.0",
    "typeorm": "^0.3.20",
    "sqlite3": "^5.1.6",
    "passport": "^0.7.0",
    "passport-jwt": "^4.0.1",
    "passport-local": "^1.0.0",
    "bcrypt": "^5.1.1",
    "openai": "^4.24.0",
    "axios": "^1.6.0",
    "class-validator": "^0.14.0",
    "class-transformer": "^0.5.1",
    "reflect-metadata": "^0.2.0",
    "rxjs": "^7.8.0"
  },
  "devDependencies": {
    "@nestjs/cli": "^10.0.0",
    "@types/node": "^20.0.0",
    "@types/bcrypt": "^5.0.0",
    "@types/passport-jwt": "^4.0.0",
    "@types/passport-local": "^1.0.0",
    "typescript": "^5.0.0",
    "ts-node": "^10.9.0"
  }
}
```

### 为什么选择 NestJS？
- **企业级架构**：内置依赖注入、模块化、装饰器
- **TypeScript 原生支持**：类型安全，与前端统一语言
- **自动生成 API 文档**：Swagger 集成
- **完善的生态系统**：认证、数据库、验证等开箱即用
- **类似 Angular 架构**：前端团队容易上手

---

## 二、数据库设计

### 核心表结构（与 Python 版一致）

#### 1. 用户表（users）
```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    avatar VARCHAR(255),
    email VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login_at TIMESTAMP
);
```

#### 2. 大模型表（models）
```sql
CREATE TABLE models (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(100) NOT NULL,
    model_identifier VARCHAR(100) NOT NULL,
    provider VARCHAR(50) NOT NULL,
    usage_tags TEXT,
    description TEXT,
    
    -- 接入配置
    api_key TEXT,
    base_url VARCHAR(255),
    local_url VARCHAR(255),
    timeout INTEGER DEFAULT 10,
    max_retries INTEGER DEFAULT 3,
    
    -- 调用参数
    temperature REAL DEFAULT 0.7,
    top_p REAL DEFAULT 1.0,
    max_tokens INTEGER DEFAULT 4096,
    presence_penalty REAL DEFAULT 0.0,
    frequency_penalty REAL DEFAULT 0.0,
    stream_enabled BOOLEAN DEFAULT FALSE,
    
    -- 状态与统计
    is_enabled BOOLEAN DEFAULT TRUE,
    is_default BOOLEAN DEFAULT FALSE,
    test_status VARCHAR(20),
    last_test_at TIMESTAMP,
    today_calls INTEGER DEFAULT 0,
    total_calls INTEGER DEFAULT 0,
    last_call_at TIMESTAMP,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 3. 智能体表（agents）
```sql
CREATE TABLE agents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    description TEXT,
    model_id INTEGER NOT NULL,
    system_prompt TEXT NOT NULL,
    
    -- 高级配置
    context_inherit BOOLEAN DEFAULT TRUE,
    max_context_length INTEGER DEFAULT 4096,
    output_format VARCHAR(20) DEFAULT 'markdown',
    
    -- 状态
    is_enabled BOOLEAN DEFAULT TRUE,
    is_template BOOLEAN DEFAULT FALSE,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (model_id) REFERENCES models(id)
);
```

#### 4. 技能表（skills）
```sql
CREATE TABLE skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    description TEXT,
    version VARCHAR(20) DEFAULT '1.0.0',
    
    -- 技能定义
    system_prompt TEXT NOT NULL,
    output_format VARCHAR(20) DEFAULT 'markdown',
    output_schema TEXT,
    
    -- 调用参数
    temperature REAL,
    max_tokens INTEGER,
    timeout INTEGER DEFAULT 30,
    max_retries INTEGER DEFAULT 2,
    
    -- 示例数据
    example_input TEXT,
    example_output TEXT,
    
    -- 依赖关系
    dependencies TEXT,
    
    -- 状态
    is_enabled BOOLEAN DEFAULT TRUE,
    is_builtin BOOLEAN DEFAULT FALSE,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 5. 智能体技能关联表（agent_skills）
```sql
CREATE TABLE agent_skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    agent_id INTEGER NOT NULL,
    skill_id INTEGER NOT NULL,
    execution_order INTEGER DEFAULT 0,
    is_enabled BOOLEAN DEFAULT TRUE,
    
    -- 参数覆盖
    temperature REAL,
    max_tokens INTEGER,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (agent_id) REFERENCES agents(id) ON DELETE CASCADE,
    FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE,
    UNIQUE(agent_id, skill_id)
);
```

#### 6. 流程表（flows）
```sql
CREATE TABLE flows (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    
    -- 流程配置（JSON格式）
    nodes TEXT NOT NULL,
    edges TEXT NOT NULL,
    variables TEXT,
    
    -- 版本管理
    version VARCHAR(20) DEFAULT '1.0.0',
    is_template BOOLEAN DEFAULT FALSE,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 7. 流程版本表（flow_versions）
```sql
CREATE TABLE flow_versions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    flow_id INTEGER NOT NULL,
    version VARCHAR(20) NOT NULL,
    nodes TEXT NOT NULL,
    edges TEXT NOT NULL,
    variables TEXT,
    note TEXT,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (flow_id) REFERENCES flows(id) ON DELETE CASCADE
);
```

#### 8. 项目表（projects）
```sql
CREATE TABLE projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    save_path VARCHAR(500) NOT NULL,
    flow_id INTEGER NOT NULL,
    
    -- 初始变量（JSON格式）
    initial_variables TEXT,
    
    -- 执行状态
    status VARCHAR(20) DEFAULT 'pending',
    current_node_id VARCHAR(50),
    progress REAL DEFAULT 0.0,
    
    -- 执行统计
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    total_time INTEGER,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (flow_id) REFERENCES flows(id)
);
```

#### 9. 项目执行日志表（project_logs）
```sql
CREATE TABLE project_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id INTEGER NOT NULL,
    node_id VARCHAR(50) NOT NULL,
    node_name VARCHAR(100),
    
    -- 执行信息
    status VARCHAR(20) NOT NULL,
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    duration INTEGER,
    
    -- 输入输出
    input_text TEXT,
    output_text TEXT,
    
    -- 错误信息
    error_message TEXT,
    error_type VARCHAR(50),
    
    -- 模型调用信息
    model_id INTEGER,
    model_name VARCHAR(100),
    tokens_used INTEGER,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);
```

#### 10. 模型调用日志表（model_call_logs）
```sql
CREATE TABLE model_call_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    model_id INTEGER NOT NULL,
    model_name VARCHAR(100),
    
    -- 调用来源
    source_type VARCHAR(50),
    source_id INTEGER,
    source_name VARCHAR(100),
    
    -- 请求响应
    system_prompt TEXT,
    user_prompt TEXT,
    response_text TEXT,
    
    -- 执行信息
    status VARCHAR(20) NOT NULL,
    duration INTEGER,
    tokens_used INTEGER,
    
    -- 错误信息
    error_message TEXT,
    error_type VARCHAR(50),
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (model_id) REFERENCES models(id)
);
```

#### 11. 技能调用日志表（skill_call_logs）
```sql
CREATE TABLE skill_call_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    skill_id INTEGER NOT NULL,
    skill_name VARCHAR(100),
    agent_id INTEGER,
    agent_name VARCHAR(100),
    
    -- 请求响应
    input_text TEXT,
    output_text TEXT,
    
    -- 执行信息
    status VARCHAR(20) NOT NULL,
    duration INTEGER,
    
    -- 模型信息
    model_id INTEGER,
    model_name VARCHAR(100),
    tokens_used INTEGER,
    
    -- 错误信息
    error_message TEXT,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (skill_id) REFERENCES skills(id)
);
```

#### 12. 操作审计日志表（audit_logs）
```sql
CREATE TABLE audit_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    operation_type VARCHAR(50) NOT NULL,
    operation_target VARCHAR(100),
    operation_detail TEXT,
    result VARCHAR(20),
    ip_address VARCHAR(50),
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 三、项目结构设计

### NestJS 模块化架构

```
backend/
├── src/
│   ├── main.ts                          # 应用入口
│   ├── app.module.ts                    # 根模块
│   ├── app.controller.ts
│   ├── app.service.ts
│   │
│   ├── common/                          # 公共模块
│   │   ├── decorators/                  # 自定义装饰器
│   │   ├── filters/                     # 异常过滤器
│   │   ├── guards/                      # 守卫（认证/权限）
│   │   ├── interceptors/                # 拦截器
│   │   ├── pipes/                       # 管道（数据验证）
│   │   └── middleware/                  # 中间件
│   │
│   ├── config/                          # 配置
│   │   ├── database.config.ts           # 数据库配置
│   │   ├── jwt.config.ts                # JWT 配置
│   │   └── app.config.ts                # 应用配置
│   │
│   ├── entities/                        # TypeORM 实体
│   │   ├── user.entity.ts
│   │   ├── model.entity.ts
│   │   ├── agent.entity.ts
│   │   ├── skill.entity.ts
│   │   ├── flow.entity.ts
│   │   ├── project.entity.ts
│   │   └── ...
│   │
│   ├── modules/                         # 业务模块
│   │   ├── auth/                        # 认证模块
│   │   │   ├── auth.module.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── strategies/
│   │   │   │   ├── jwt.strategy.ts
│   │   │   │   └── local.strategy.ts
│   │   │   └── dto/
│   │   │       ├── login.dto.ts
│   │   │       └── register.dto.ts
│   │   │
│   │   ├── models/                      # 模型管理模块
│   │   │   ├── models.module.ts
│   │   │   ├── models.controller.ts
│   │   │   ├── models.service.ts
│   │   │   └── dto/
│   │   │       ├── create-model.dto.ts
│   │   │       ├── update-model.dto.ts
│   │   │       └── model-response.dto.ts
│   │   │
│   │   ├── agents/                      # 智能体管理模块
│   │   │   ├── agents.module.ts
│   │   │   ├── agents.controller.ts
│   │   │   ├── agents.service.ts
│   │   │   └── dto/
│   │   │
│   │   ├── skills/                      # 技能管理模块
│   │   │   ├── skills.module.ts
│   │   │   ├── skills.controller.ts
│   │   │   ├── skills.service.ts
│   │   │   └── dto/
│   │   │
│   │   ├── flows/                       # 流程编排模块
│   │   │   ├── flows.module.ts
│   │   │   ├── flows.controller.ts
│   │   │   ├── flows.service.ts
│   │   │   ├── flow-executor.service.ts  # 流程执行引擎
│   │   │   └── dto/
│   │   │
│   │   ├── projects/                    # 项目执行模块
│   │   │   ├── projects.module.ts
│   │   │   ├── projects.controller.ts
│   │   │   ├── projects.service.ts
│   │   │   └── dto/
│   │   │
│   │   └── settings/                    # 系统设置模块
│   │       ├── settings.module.ts
│   │       ├── settings.controller.ts
│   │       ├── settings.service.ts
│   │       └── dto/
│   │
│   ├── core/                            # 核心功能
│   │   ├── model-caller/                # 模型统一调用封装
│   │   │   ├── model-caller.service.ts
│   │   │   ├── openai-caller.ts
│   │   │   ├── deepseek-caller.ts
│   │   │   └── local-model-caller.ts
│   │   │
│   │   ├── flow-executor/               # 流程执行引擎
│   │   │   ├── flow-executor.service.ts
│   │   │   ├── node-executors/
│   │   │   │   ├── start-node.executor.ts
│   │   │   │   ├── agent-node.executor.ts
│   │   │   │   ├── condition-node.executor.ts
│   │   │   │   └── end-node.executor.ts
│   │   │   └── context-manager.ts       # 上下文管理
│   │   │
│   │   └── file-manager/                # 文件管理
│   │       ├── file-manager.service.ts
│   │       └── project-generator.ts     # 项目文件生成
│   │
│   └── utils/                           # 工具函数
│       ├── crypto.util.ts               # 加密工具
│       ├── logger.util.ts               # 日志工具
│       └── validation.util.ts           # 验证工具
│
├── test/                                # 测试
│   ├── app.e2e-spec.ts
│   └── jest-e2e.json
│
├── .eslintrc.js
├── .prettierrc
├── tsconfig.json
├── nest-cli.json
├── package.json
└── README.md
```

---

## 四、核心代码实现

### 1. 实体定义（TypeORM）

#### 用户实体（entities/user.entity.ts）

```typescript
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column({ name: 'password_hash' })
  passwordHash: string;

  @Column({ nullable: true })
  avatar: string;

  @Column({ nullable: true })
  email: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'last_login_at', nullable: true })
  lastLoginAt: Date;
}
```

#### 模型实体（entities/model.entity.ts）

```typescript
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('models')
export class Model {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ name: 'model_identifier' })
  modelIdentifier: string;

  @Column()
  provider: string;

  @Column({ name: 'usage_tags', type: 'simple-json', nullable: true })
  usageTags: string[];

  @Column({ type: 'text', nullable: true })
  description: string;

  // 接入配置
  @Column({ name: 'api_key', nullable: true })
  apiKey: string;

  @Column({ name: 'base_url', nullable: true })
  baseUrl: string;

  @Column({ name: 'local_url', nullable: true })
  localUrl: string;

  @Column({ default: 10 })
  timeout: number;

  @Column({ name: 'max_retries', default: 3 })
  maxRetries: number;

  // 调用参数
  @Column({ type: 'real', default: 0.7 })
  temperature: number;

  @Column({ name: 'top_p', type: 'real', default: 1.0 })
  topP: number;

  @Column({ name: 'max_tokens', default: 4096 })
  maxTokens: number;

  @Column({ name: 'presence_penalty', type: 'real', default: 0.0 })
  presencePenalty: number;

  @Column({ name: 'frequency_penalty', type: 'real', default: 0.0 })
  frequencyPenalty: number;

  @Column({ name: 'stream_enabled', default: false })
  streamEnabled: boolean;

  // 状态与统计
  @Column({ name: 'is_enabled', default: true })
  isEnabled: boolean;

  @Column({ name: 'is_default', default: false })
  isDefault: boolean;

  @Column({ name: 'test_status', nullable: true })
  testStatus: string;

  @Column({ name: 'last_test_at', nullable: true })
  lastTestAt: Date;

  @Column({ name: 'today_calls', default: 0 })
  todayCalls: number;

  @Column({ name: 'total_calls', default: 0 })
  totalCalls: number;

  @Column({ name: 'last_call_at', nullable: true })
  lastCallAt: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
```

---

### 2. 模型统一调用封装（核心）

#### 模型调用服务（core/model-caller/model-caller.service.ts）

```typescript
import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import OpenAI from 'openai';
import axios from 'axios';
import { Model } from '../../entities/model.entity';
import { ModelCallLog } from '../../entities/model-call-log.entity';

export interface ModelCallOptions {
  modelId: number;
  systemPrompt: string;
  userPrompt: string;
  temperature?: number;
  stream?: boolean;
}

export interface ModelCallResult {
  content: string;
  tokensUsed: number;
  duration: number;
}

@Injectable()
export class ModelCallerService {
  private readonly logger = new Logger(ModelCallerService.name);

  constructor(
    @InjectRepository(Model)
    private modelRepository: Repository<Model>,
    @InjectRepository(ModelCallLog)
    private callLogRepository: Repository<ModelCallLog>,
  ) {}

  /**
   * 统一模型调用接口
   */
  async call(options: ModelCallOptions): Promise<ModelCallResult> {
    const { modelId, systemPrompt, userPrompt, temperature, stream = false } = options;

    // 1. 获取模型配置
    const model = await this.modelRepository.findOne({ where: { id: modelId } });
    if (!model) {
      throw new Error(`Model with id ${modelId} not found`);
    }

    if (!model.isEnabled) {
      throw new Error(`Model ${model.name} is disabled`);
    }

    const startTime = Date.now();
    let result: ModelCallResult;
    let status = 'success';
    let errorMessage = '';

    try {
      // 2. 根据模型类型调用对应的接口
      if (model.provider === 'openai' || model.provider === 'deepseek' || model.provider === 'azure') {
        result = await this.callOpenAICompatible(model, systemPrompt, userPrompt, temperature, stream);
      } else if (model.provider === 'ollama' || model.provider === 'local') {
        result = await this.callLocalModel(model, systemPrompt, userPrompt, temperature, stream);
      } else {
        throw new Error(`Unsupported model provider: ${model.provider}`);
      }

      // 3. 更新模型统计
      await this.updateModelStats(model, result.tokensUsed);
    } catch (error) {
      status = 'failed';
      errorMessage = error.message;
      this.logger.error(`Model call failed: ${error.message}`, error.stack);
      throw error;
    } finally {
      // 4. 记录调用日志
      const duration = Date.now() - startTime;
      await this.saveCallLog(model, systemPrompt, userPrompt, result?.content || '', status, duration, result?.tokensUsed || 0, errorMessage);
    }

    return result;
  }

  /**
   * 调用 OpenAI 兼容接口（OpenAI、DeepSeek、Azure）
   */
  private async callOpenAICompatible(
    model: Model,
    systemPrompt: string,
    userPrompt: string,
    temperature?: number,
    stream?: boolean,
  ): Promise<ModelCallResult> {
    const openai = new OpenAI({
      apiKey: this.decryptApiKey(model.apiKey),
      baseURL: model.baseUrl,
      timeout: model.timeout * 1000,
    });

    const startTime = Date.now();

    const response = await openai.chat.completions.create({
      model: model.modelIdentifier,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: temperature ?? model.temperature,
      top_p: model.topP,
      max_tokens: model.maxTokens,
      presence_penalty: model.presencePenalty,
      frequency_penalty: model.frequencyPenalty,
      stream,
    });

    const duration = Date.now() - startTime;

    if (stream) {
      // 流式返回处理（简化示例）
      let content = '';
      for await (const chunk of response as any) {
        content += chunk.choices[0]?.delta?.content || '';
      }
      return {
        content,
        tokensUsed: 0, // 流式返回无法准确统计 token
        duration,
      };
    } else {
      const choice = response.choices[0];
      return {
        content: choice.message.content,
        tokensUsed: response.usage.total_tokens,
        duration,
      };
    }
  }

  /**
   * 调用本地模型（Ollama、llama.cpp）
   */
  private async callLocalModel(
    model: Model,
    systemPrompt: string,
    userPrompt: string,
    temperature?: number,
    stream?: boolean,
  ): Promise<ModelCallResult> {
    const startTime = Date.now();

    // Ollama API 调用示例
    const response = await axios.post(
      `${model.localUrl}/api/chat`,
      {
        model: model.modelIdentifier,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        stream,
        options: {
          temperature: temperature ?? model.temperature,
          top_p: model.topP,
          num_predict: model.maxTokens,
        },
      },
      {
        timeout: model.timeout * 1000,
      },
    );

    const duration = Date.now() - startTime;

    return {
      content: response.data.message.content,
      tokensUsed: 0, // Ollama 不返回 token 数量
      duration,
    };
  }

  /**
   * 更新模型统计
   */
  private async updateModelStats(model: Model, tokensUsed: number): Promise<void> {
    model.totalCalls += 1;
    model.todayCalls += 1;
    model.lastCallAt = new Date();
    await this.modelRepository.save(model);
  }

  /**
   * 保存调用日志
   */
  private async saveCallLog(
    model: Model,
    systemPrompt: string,
    userPrompt: string,
    responseText: string,
    status: string,
    duration: number,
    tokensUsed: number,
    errorMessage: string,
  ): Promise<void> {
    const log = this.callLogRepository.create({
      modelId: model.id,
      modelName: model.name,
      systemPrompt,
      userPrompt,
      responseText: responseText.substring(0, 1000), // 截断保存
      status,
      duration,
      tokensUsed,
      errorMessage,
    });

    await this.callLogRepository.save(log);
  }

  /**
   * 解密 API Key（简化示例）
   */
  private decryptApiKey(encryptedKey: string): string {
    // TODO: 实现 AES 解密
    return encryptedKey;
  }
}
```

---

### 3. 流程执行引擎（核心）

#### 流程执行服务（core/flow-executor/flow-executor.service.ts）

```typescript
import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Flow } from '../../entities/flow.entity';
import { Project } from '../../entities/project.entity';
import { ProjectLog } from '../../entities/project-log.entity';
import { ModelCallerService } from '../model-caller/model-caller.service';

export interface FlowNode {
  id: string;
  type: 'start' | 'agent' | 'condition' | 'review' | 'end';
  position: { x: number; y: number };
  data: any;
}

export interface FlowEdge {
  id: string;
  source: string;
  target: string;
  type?: string;
}

export interface ExecutionContext {
  projectId: number;
  variables: Record<string, any>;
  currentNodeId: string;
}

@Injectable()
export class FlowExecutorService {
  private readonly logger = new Logger(FlowExecutorService.name);

  constructor(
    @InjectRepository(Flow)
    private flowRepository: Repository<Flow>,
    @InjectRepository(Project)
    private projectRepository: Repository<Project>,
    @InjectRepository(ProjectLog)
    private projectLogRepository: Repository<ProjectLog>,
    private modelCallerService: ModelCallerService,
  ) {}

  /**
   * 执行流程
   */
  async execute(flowId: number, projectId: number, initialVariables: Record<string, any>): Promise<void> {
    // 1. 加载流程配置
    const flow = await this.flowRepository.findOne({ where: { id: flowId } });
    if (!flow) {
      throw new Error(`Flow with id ${flowId} not found`);
    }

    const nodes: FlowNode[] = JSON.parse(flow.nodes);
    const edges: FlowEdge[] = JSON.parse(flow.edges);

    // 2. 初始化执行上下文
    const context: ExecutionContext = {
      projectId,
      variables: { ...initialVariables },
      currentNodeId: '',
    };

    // 3. 更新项目状态为执行中
    await this.projectRepository.update(projectId, {
      status: 'running',
      startedAt: new Date(),
    });

    try {
      // 4. 找到开始节点
      const startNode = nodes.find(n => n.type === 'start');
      if (!startNode) {
        throw new Error('Start node not found');
      }

      // 5. 按拓扑顺序执行节点
      await this.executeNodes(startNode, nodes, edges, context);

      // 6. 更新项目状态为完成
      await this.projectRepository.update(projectId, {
        status: 'completed',
        completedAt: new Date(),
        progress: 100,
      });
    } catch (error) {
      // 7. 更新项目状态为失败
      await this.projectRepository.update(projectId, {
        status: 'failed',
        completedAt: new Date(),
      });
      throw error;
    }
  }

  /**
   * 执行节点（递归）
   */
  private async executeNodes(
    currentNode: FlowNode,
    nodes: FlowNode[],
    edges: FlowEdge[],
    context: ExecutionContext,
  ): Promise<void> {
    context.currentNodeId = currentNode.id;

    // 记录节点开始执行
    const startTime = Date.now();
    await this.saveProjectLog(context.projectId, currentNode.id, currentNode.data?.name || currentNode.type, 'running');

    try {
      // 根据节点类型执行
      switch (currentNode.type) {
        case 'start':
          await this.executeStartNode(currentNode, context);
          break;
        case 'agent':
          await this.executeAgentNode(currentNode, context);
          break;
        case 'condition':
          await this.executeConditionNode(currentNode, context);
          break;
        case 'review':
          await this.executeReviewNode(currentNode, context);
          break;
        case 'end':
          await this.executeEndNode(currentNode, context);
          return; // 结束节点不继续执行
      }

      // 记录节点执行成功
      const duration = Date.now() - startTime;
      await this.saveProjectLog(context.projectId, currentNode.id, currentNode.data?.name || currentNode.type, 'success', duration);

      // 找到下一个节点
      const nextNodes = this.getNextNodes(currentNode.id, nodes, edges);
      for (const nextNode of nextNodes) {
        await this.executeNodes(nextNode, nodes, edges, context);
      }
    } catch (error) {
      // 记录节点执行失败
      const duration = Date.now() - startTime;
      await this.saveProjectLog(
        context.projectId,
        currentNode.id,
        currentNode.data?.name || currentNode.type,
        'failed',
        duration,
        error.message,
      );
      throw error;
    }
  }

  /**
   * 执行开始节点
   */
  private async executeStartNode(node: FlowNode, context: ExecutionContext): Promise<void> {
    // 初始化全局变量
    if (node.data.variables) {
      for (const variable of node.data.variables) {
        context.variables[variable.name] = variable.default_value;
      }
    }
  }

  /**
   * 执行智能体节点
   */
  private async executeAgentNode(node: FlowNode, context: ExecutionContext): Promise<void> {
    const { agent_id, skill_ids, output_variable } = node.data;

    // 1. 构建用户提示词（替换变量）
    let userPrompt = '';
    for (const [key, value] of Object.entries(context.variables)) {
      userPrompt += `${key}: ${value}\n`;
    }

    // 2. 获取智能体配置（从数据库）
    // TODO: 从数据库获取智能体的 systemPrompt

    // 3. 调用模型
    const result = await this.modelCallerService.call({
      modelId: 1, // TODO: 从智能体配置获取
      systemPrompt: '你是专业的需求分析师...', // TODO: 从智能体配置获取
      userPrompt,
    });

    // 4. 保存输出到变量
    if (output_variable) {
      context.variables[output_variable] = result.content;
    }
  }

  /**
   * 执行条件分支节点
   */
  private async executeConditionNode(node: FlowNode, context: ExecutionContext): Promise<void> {
    // 条件判断逻辑（简化示例）
    // TODO: 实现条件表达式解析
  }

  /**
   * 执行人工审核节点
   */
  private async executeReviewNode(node: FlowNode, context: ExecutionContext): Promise<void> {
    // 暂停执行，等待人工审核
    // TODO: 实现人工审核逻辑
  }

  /**
   * 执行结束节点
   */
  private async executeEndNode(node: FlowNode, context: ExecutionContext): Promise<void> {
    // 结束执行
    this.logger.log(`Flow execution completed for project ${context.projectId}`);
  }

  /**
   * 获取下一个节点
   */
  private getNextNodes(currentNodeId: string, nodes: FlowNode[], edges: FlowEdge[]): FlowNode[] {
    const outgoingEdges = edges.filter(e => e.source === currentNodeId);
    const nextNodeIds = outgoingEdges.map(e => e.target);
    return nodes.filter(n => nextNodeIds.includes(n.id));
  }

  /**
   * 保存项目执行日志
   */
  private async saveProjectLog(
    projectId: number,
    nodeId: string,
    nodeName: string,
    status: string,
    duration?: number,
    errorMessage?: string,
  ): Promise<void> {
    const log = this.projectLogRepository.create({
      projectId,
      nodeId,
      nodeName,
      status,
      duration,
      errorMessage,
      startedAt: new Date(),
    });

    await this.projectLogRepository.save(log);
  }
}
```

---

### 4. 控制器示例

#### 模型管理控制器（modules/models/models.controller.ts）

```typescript
import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ModelsService } from './models.service';
import { CreateModelDto } from './dto/create-model.dto';
import { UpdateModelDto } from './dto/update-model.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('models')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/v1/models')
export class ModelsController {
  constructor(private readonly modelsService: ModelsService) {}

  @Get()
  @ApiOperation({ summary: '获取模型列表' })
  @ApiResponse({ status: 200, description: '成功' })
  async findAll(@Query() query: any) {
    return this.modelsService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: '获取模型详情' })
  async findOne(@Param('id') id: number) {
    return this.modelsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: '创建模型' })
  async create(@Body() createModelDto: CreateModelDto) {
    return this.modelsService.create(createModelDto);
  }

  @Put(':id')
  @ApiOperation({ summary: '更新模型' })
  async update(@Param('id') id: number, @Body() updateModelDto: UpdateModelDto) {
    return this.modelsService.update(id, updateModelDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: '删除模型' })
  async remove(@Param('id') id: number) {
    return this.modelsService.remove(id);
  }

  @Post(':id/test')
  @ApiOperation({ summary: '测试模型连通性' })
  async test(@Param('id') id: number) {
    return this.modelsService.testConnection(id);
  }
}
```

---

## 五、API 接口规范

### 统一响应格式

```typescript
// common/interceptors/transform.interceptor.ts

import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Response<T> {
  code: number;
  message: string;
  data: T;
  timestamp: number;
}

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, Response<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<Response<T>> {
    return next.handle().pipe(
      map(data => ({
        code: 200,
        message: 'success',
        data,
        timestamp: Date.now(),
      })),
    );
  }
}
```

### 统一错误处理

```typescript
// common/filters/all-exceptions.filter.ts

import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      message = typeof exceptionResponse === 'string' ? exceptionResponse : (exceptionResponse as any).message;
    }

    response.status(status).json({
      code: status,
      message,
      data: null,
      timestamp: Date.now(),
    });
  }
}
```

---

## 六、开发排期建议

### 后端 P0 功能（4-6 周）

**第 1-2 周：基础架构**
- 项目初始化（NestJS + TypeORM + SQLite）
- 数据库设计与迁移
- 认证模块（JWT）
- 模型管理模块（增删改查/测试/调用封装）

**第 3-4 周：核心功能**
- 智能体管理模块（创建/绑定模型/执行测试）
- 技能系统模块（技能库/安装到智能体）
- 流程编排模块（保存/加载/校验）
- 项目执行模块（创建/执行/日志）

**第 5-6 周：完善与测试**
- 流程执行引擎（节点执行/上下文传递）
- 文件生成与管理
- 错误处理与日志记录
- 接口测试与文档完善

---

**文档状态**：已更新为 Node.js + NestJS 版本  
**下一步**：小武确认后启动后端开发
