# AI项目开发平台 - 后端接口设计文档

**文档版本**：V1.0  
**创建日期**：2026年03月26日  
**创建人**：小文（产品经理）  
**审核人**：小武（后端开发）

---

## 一、技术栈建议

### 后端框架
- **Python 3.10+**
- **FastAPI**：现代高性能 Web 框架，自动生成 OpenAPI 文档
- **SQLAlchemy**：ORM 框架
- **SQLite**：轻量级数据库（个人版）
- **Pydantic**：数据验证和序列化
- **httpx**：HTTP 客户端（用于调用大模型）

### 为什么选择 FastAPI？
- 性能优秀（基于 Starlette 和 Pydantic）
- 自动生成 API 文档（Swagger UI）
- 原生支持异步（async/await）
- 类型提示友好（Python 3.7+）
- 社区活跃，文档完善

---

## 二、数据库设计

### 核心表结构

#### 1. 用户表（users）
```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,  -- bcrypt加密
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
    name VARCHAR(100) NOT NULL,              -- 模型名称（用户自定义）
    model_identifier VARCHAR(100) NOT NULL,  -- 模型标识（如gpt-4o）
    provider VARCHAR(50) NOT NULL,           -- 厂商/来源
    usage_tags TEXT,                         -- 用途标签（JSON数组）
    description TEXT,                        -- 备注描述
    
    -- 接入配置
    api_key TEXT,                            -- API Key（AES加密）
    base_url VARCHAR(255),                   -- 接口地址
    local_url VARCHAR(255),                  -- 本地服务地址
    timeout INTEGER DEFAULT 10,              -- 超时时间（秒）
    max_retries INTEGER DEFAULT 3,           -- 最大重试次数
    
    -- 调用参数
    temperature REAL DEFAULT 0.7,
    top_p REAL DEFAULT 1.0,
    max_tokens INTEGER DEFAULT 4096,
    presence_penalty REAL DEFAULT 0.0,
    frequency_penalty REAL DEFAULT 0.0,
    stream_enabled BOOLEAN DEFAULT FALSE,
    
    -- 状态与统计
    is_enabled BOOLEAN DEFAULT TRUE,
    is_default BOOLEAN DEFAULT FALSE,        -- 是否为系统默认模型
    test_status VARCHAR(20),                 -- 测试状态
    last_test_at TIMESTAMP,                  -- 最后测试时间
    today_calls INTEGER DEFAULT 0,           -- 今日调用次数
    total_calls INTEGER DEFAULT 0,           -- 累计调用次数
    last_call_at TIMESTAMP,                  -- 最后调用时间
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 3. 智能体表（agents）
```sql
CREATE TABLE agents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,           -- 分类（需求/设计/开发/测试/运维）
    description TEXT,
    model_id INTEGER NOT NULL,               -- 绑定的模型ID
    system_prompt TEXT NOT NULL,             -- 系统提示词
    
    -- 高级配置
    context_inherit BOOLEAN DEFAULT TRUE,    -- 是否继承前序输出
    max_context_length INTEGER DEFAULT 4096, -- 最大上下文长度
    output_format VARCHAR(20) DEFAULT 'markdown', -- 输出格式
    
    -- 状态
    is_enabled BOOLEAN DEFAULT TRUE,
    is_template BOOLEAN DEFAULT FALSE,       -- 是否为模板
    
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
    category VARCHAR(50) NOT NULL,           -- 分类（需求/架构/前端/后端/测试/部署）
    description TEXT,
    version VARCHAR(20) DEFAULT '1.0.0',
    
    -- 技能定义
    system_prompt TEXT NOT NULL,             -- 系统提示词（Prompt模板）
    output_format VARCHAR(20) DEFAULT 'markdown',
    output_schema TEXT,                      -- 输出字段定义（JSON Schema）
    
    -- 调用参数
    temperature REAL,
    max_tokens INTEGER,
    timeout INTEGER DEFAULT 30,
    max_retries INTEGER DEFAULT 2,
    
    -- 示例数据
    example_input TEXT,                      -- 示例输入
    example_output TEXT,                     -- 示例输出
    
    -- 依赖关系
    dependencies TEXT,                       -- 依赖的其他技能（JSON数组）
    
    -- 状态
    is_enabled BOOLEAN DEFAULT TRUE,
    is_builtin BOOLEAN DEFAULT FALSE,        -- 是否为内置技能
    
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
    execution_order INTEGER DEFAULT 0,       -- 执行顺序
    is_enabled BOOLEAN DEFAULT TRUE,
    
    -- 参数覆盖
    temperature REAL,                        -- 覆盖技能默认参数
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
    nodes TEXT NOT NULL,                     -- 节点配置（JSON）
    edges TEXT NOT NULL,                     -- 连线配置（JSON）
    variables TEXT,                          -- 全局变量定义（JSON）
    
    -- 版本管理
    version VARCHAR(20) DEFAULT '1.0.0',
    is_template BOOLEAN DEFAULT FALSE,       -- 是否为模板
    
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
    note TEXT,                               -- 版本备注
    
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
    save_path VARCHAR(500) NOT NULL,         -- 项目保存路径
    flow_id INTEGER NOT NULL,                -- 使用的流程ID
    
    -- 初始变量（JSON格式）
    initial_variables TEXT,
    
    -- 执行状态
    status VARCHAR(20) DEFAULT 'pending',    -- pending/running/paused/completed/failed
    current_node_id VARCHAR(50),             -- 当前执行节点ID
    progress REAL DEFAULT 0.0,               -- 执行进度（0-100）
    
    -- 执行统计
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    total_time INTEGER,                      -- 总耗时（秒）
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (flow_id) REFERENCES flows(id)
);
```

#### 9. 项目执行日志表（project_logs）
```sql
CREATE TABLE project_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id INTEGER NOT NULL,
    node_id VARCHAR(50) NOT NULL,            -- 节点ID
    node_name VARCHAR(100),                  -- 节点名称
    
    -- 执行信息
    status VARCHAR(20) NOT NULL,             -- waiting/running/success/failed
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    duration INTEGER,                        -- 耗时（毫秒）
    
    -- 输入输出
    input_text TEXT,                         -- 输入内容（截断）
    output_text TEXT,                        -- 输出内容（截断）
    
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
    source_type VARCHAR(50),                 -- agent/flow_node/skill
    source_id INTEGER,
    source_name VARCHAR(100),
    
    -- 请求响应
    system_prompt TEXT,                      -- 系统提示词（可选记录）
    user_prompt TEXT,                        -- 用户输入（可选记录）
    response_text TEXT,                      -- 响应内容（截断）
    
    -- 执行信息
    status VARCHAR(20) NOT NULL,             -- success/failed
    duration INTEGER,                        -- 耗时（毫秒）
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
    status VARCHAR(20) NOT NULL,             -- success/failed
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
    operation_type VARCHAR(50) NOT NULL,     -- login/logout/create/delete/update/execute
    operation_target VARCHAR(100),           -- 操作对象（如模型名称、智能体名称）
    operation_detail TEXT,                   -- 操作详情（JSON）
    result VARCHAR(20),                      -- success/failed
    ip_address VARCHAR(50),
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 三、核心接口设计

### 1. 认证接口

#### 1.1 用户登录
```http
POST /api/v1/auth/login
```

**请求体**：
```json
{
  "username": "admin",
  "password": "password123"
}
```

**响应**：
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "token_type": "bearer",
    "expires_in": 604800  // 7天（秒）
  }
}
```

#### 1.2 获取当前用户信息
```http
GET /api/v1/auth/me
```

**响应**：
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 1,
    "username": "admin",
    "avatar": "/uploads/avatars/admin.png",
    "email": "admin@example.com",
    "created_at": "2026-03-26T10:00:00Z",
    "last_login_at": "2026-03-26T15:00:00Z"
  }
}
```

---

### 2. 大模型管理接口

#### 2.1 获取模型列表
```http
GET /api/v1/models?page=1&page_size=20&provider=openai&is_enabled=true
```

**响应**：
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "total": 10,
    "page": 1,
    "page_size": 20,
    "items": [
      {
        "id": 1,
        "name": "GPT-4o 通用",
        "model_identifier": "gpt-4o",
        "provider": "openai",
        "usage_tags": ["通用对话", "代码生成"],
        "description": "GPT-4o 通用模型",
        "is_enabled": true,
        "is_default": true,
        "test_status": "success",
        "last_test_at": "2026-03-26T14:00:00Z",
        "today_calls": 15,
        "total_calls": 150,
        "last_call_at": "2026-03-26T15:00:00Z",
        "created_at": "2026-03-20T10:00:00Z"
      }
    ]
  }
}
```

#### 2.2 创建模型
```http
POST /api/v1/models
```

**请求体**：
```json
{
  "name": "DeepSeek 代码专用",
  "model_identifier": "deepseek-chat",
  "provider": "deepseek",
  "usage_tags": ["代码生成"],
  "description": "DeepSeek-V2 适合代码生成",
  
  "api_key": "sk-xxxxxx",
  "base_url": "https://api.deepseek.com/v1",
  "timeout": 10,
  "max_retries": 3,
  
  "temperature": 0.3,
  "top_p": 1.0,
  "max_tokens": 4096,
  "presence_penalty": 0.0,
  "frequency_penalty": 0.0,
  "stream_enabled": false
}
```

**响应**：
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 2,
    "name": "DeepSeek 代码专用",
    "created_at": "2026-03-26T15:00:00Z"
  }
}
```

#### 2.3 更新模型
```http
PUT /api/v1/models/{id}
```

#### 2.4 删除模型
```http
DELETE /api/v1/models/{id}
```

**响应**：
```json
{
  "code": 200,
  "message": "模型删除成功",
  "data": null
}
```

**错误响应**（模型已被智能体绑定）：
```json
{
  "code": 409,
  "message": "该模型已关联智能体，需先解除绑定或删除关联智能体",
  "data": {
    "bound_agents": [
      {"id": 1, "name": "需求分析师智能体"},
      {"id": 3, "name": "前端开发智能体"}
    ]
  }
}
```

#### 2.5 测试模型连通性
```http
POST /api/v1/models/{id}/test
```

**响应**（成功）：
```json
{
  "code": 200,
  "message": "模型连通正常",
  "data": {
    "response": "测试成功",
    "duration": 1234,  // 毫秒
    "tokens_used": 10
  }
}
```

**响应**（失败）：
```json
{
  "code": 400,
  "message": "API Key无效，请检查密钥是否正确",
  "data": {
    "error_type": "invalid_api_key",
    "error_detail": "Incorrect API key provided"
  }
}
```

#### 2.6 统一模型调用接口（核心）
```http
POST /api/v1/model/chat
```

**请求体**：
```json
{
  "model_id": 1,
  "system_prompt": "你是专业的需求分析师...",
  "user_prompt": "用户需求：做一个个人博客系统...",
  "temperature": 0.7,  // 可选，覆盖模型默认配置
  "stream": false
}
```

**响应**（非流式）：
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "content": "# 个人博客系统需求规格说明书\n\n## 1. 产品概述...",
    "tokens_used": 1500,
    "duration": 3500  // 毫秒
  }
}
```

**响应**（流式，需设置 stream: true）：
```
data: {"content": "# 个人博客系统需求规格说明书\n\n", "done": false}
data: {"content": "## 1. 产品概述\n\n", "done": false}
data: {"content": "本系统是一个...", "done": true}
```

---

### 3. 智能体管理接口

#### 3.1 获取智能体列表
```http
GET /api/v1/agents?category=需求类&is_enabled=true
```

#### 3.2 创建智能体
```http
POST /api/v1/agents
```

**请求体**：
```json
{
  "name": "需求分析师智能体",
  "category": "需求类",
  "description": "梳理用户需求，生成规范需求文档",
  "model_id": 1,
  "system_prompt": "你是专业的需求分析师，基于用户输入的需求内容，整理成结构化的《软件需求规格说明书》...",
  "context_inherit": true,
  "max_context_length": 4096,
  "output_format": "markdown"
}
```

#### 3.3 安装技能到智能体
```http
POST /api/v1/agents/{id}/install-skill
```

**请求体**：
```json
{
  "skill_id": 1,
  "execution_order": 1,
  "temperature": 0.5  // 可选，覆盖技能默认参数
}
```

#### 3.4 卸载技能
```http
DELETE /api/v1/agents/{id}/skills/{skill_id}
```

#### 3.5 执行智能体（测试）
```http
POST /api/v1/agents/{id}/execute
```

**请求体**：
```json
{
  "input": "做一个个人博客系统，支持用户注册登录、发布文章、评论",
  "variables": {  // 可选，传递上下文变量
    "项目名称": "个人博客系统",
    "技术栈": "Vue3 + FastAPI"
  }
}
```

**响应**：
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "output": "# 个人博客系统需求规格说明书\n\n## 1. 产品概述...",
    "tokens_used": 1500,
    "duration": 3500,
    "log_id": 123  // 执行日志ID
  }
}
```

---

### 4. 技能管理接口

#### 4.1 获取技能列表
```http
GET /api/v1/skills?category=需求&is_builtin=true
```

#### 4.2 创建技能
```http
POST /api/v1/skills
```

**请求体**：
```json
{
  "name": "需求文档生成",
  "category": "需求",
  "description": "生成结构化《需求规格说明书》",
  "version": "1.0.0",
  
  "system_prompt": "你是专业的需求文档编写专家，基于用户需求内容，生成符合IEEE标准的《软件需求规格说明书》...\n\n用户需求：{{需求内容}}",
  "output_format": "markdown",
  "output_schema": {
    "type": "object",
    "properties": {
      "title": {"type": "string"},
      "overview": {"type": "string"},
      "functional_requirements": {"type": "array"},
      "non_functional_requirements": {"type": "array"}
    }
  },
  
  "temperature": 0.7,
  "max_tokens": 4096,
  "timeout": 30,
  "max_retries": 2,
  
  "example_input": "做一个个人博客系统",
  "example_output": "# 个人博客系统需求规格说明书\n\n## 1. 产品概述...",
  
  "dependencies": []
}
```

#### 4.3 测试技能
```http
POST /api/v1/skills/{id}/test
```

**请求体**：
```json
{
  "input": "做一个个人博客系统",
  "variables": {
    "需求内容": "做一个个人博客系统，支持用户注册登录、发布文章、评论"
  }
}
```

#### 4.4 导入技能
```http
POST /api/v1/skills/import
```

**请求体**（multipart/form-data）：
```
file: <skill.json>
```

#### 4.5 导出技能
```http
GET /api/v1/skills/{id}/export
```

**响应**：
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "download_url": "/api/v1/downloads/skills/1/export"
  }
}
```

---

### 5. 流程编排接口

#### 5.1 获取流程列表
```http
GET /api/v1/flows?is_template=true
```

#### 5.2 创建流程
```http
POST /api/v1/flows
```

**请求体**：
```json
{
  "name": "Web全栈项目开发流程",
  "description": "从需求到部署的完整开发流程",
  
  "nodes": [
    {
      "id": "start_1",
      "type": "start",
      "position": {"x": 100, "y": 100},
      "data": {
        "variables": [
          {"name": "项目名称", "type": "string", "default_value": ""},
          {"name": "需求描述", "type": "text", "default_value": ""}
        ]
      }
    },
    {
      "id": "agent_1",
      "type": "agent",
      "position": {"x": 300, "y": 100},
      "data": {
        "agent_id": 1,
        "skill_ids": [1, 2],
        "timeout": 60,
        "max_retries": 2
      }
    },
    {
      "id": "end_1",
      "type": "end",
      "position": {"x": 500, "y": 100},
      "data": {}
    }
  ],
  
  "edges": [
    {
      "id": "edge_1",
      "source": "start_1",
      "target": "agent_1",
      "type": "default"
    },
    {
      "id": "edge_2",
      "source": "agent_1",
      "target": "end_1",
      "type": "default"
    }
  ],
  
  "variables": [
    {"name": "需求文档", "type": "text", "scope": "global"},
    {"name": "架构设计", "type": "text", "scope": "global"}
  ]
}
```

#### 5.3 校验流程
```http
POST /api/v1/flows/{id}/validate
```

**响应**（校验通过）：
```json
{
  "code": 200,
  "message": "流程校验通过",
  "data": {
    "is_valid": true,
    "errors": []
  }
}
```

**响应**（校验失败）：
```json
{
  "code": 400,
  "message": "流程校验失败",
  "data": {
    "is_valid": false,
    "errors": [
      {
        "type": "node_error",
        "node_id": "start_1",
        "message": "开始节点只能存在1个，当前有2个"
      },
      {
        "type": "variable_error",
        "node_id": "agent_1",
        "message": "变量{{需求文档}}未定义，请检查上下文赋值节点"
      }
    ]
  }
}
```

#### 5.4 模拟执行流程
```http
POST /api/v1/flows/{id}/simulate
```

**请求体**：
```json
{
  "initial_variables": {
    "项目名称": "个人博客系统",
    "需求描述": "做一个个人博客系统"
  }
}
```

**响应**：
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "execution_path": ["start_1", "agent_1", "end_1"],
    "variable_changes": [
      {
        "node_id": "start_1",
        "variables": {
          "项目名称": "个人博客系统",
          "需求描述": "做一个个人博客系统"
        }
      },
      {
        "node_id": "agent_1",
        "variables": {
          "需求文档": "# 个人博客系统需求规格说明书..."
        }
      }
    ]
  }
}
```

#### 5.5 获取流程版本列表
```http
GET /api/v1/flows/{id}/versions
```

#### 5.6 回滚到指定版本
```http
POST /api/v1/flows/{id}/rollback
```

**请求体**：
```json
{
  "version": "1.1.0"
}
```

---

### 6. 项目执行接口

#### 6.1 创建项目
```http
POST /api/v1/projects
```

**请求体**：
```json
{
  "name": "个人博客系统",
  "description": "一个简单的个人博客系统",
  "save_path": "D:/projects/blog",
  "flow_id": 1,
  
  "initial_variables": {
    "项目名称": "个人博客系统",
    "需求描述": "做一个个人博客系统，支持用户注册登录、发布文章、评论",
    "技术栈": "Vue3 + FastAPI",
    "目标平台": "Web"
  }
}
```

#### 6.2 执行项目
```http
POST /api/v1/projects/{id}/execute
```

**响应**：
```json
{
  "code": 200,
  "message": "项目开始执行",
  "data": {
    "status": "running",
    "current_node_id": "start_1"
  }
}
```

#### 6.3 获取项目执行状态
```http
GET /api/v1/projects/{id}/status
```

**响应**：
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "status": "running",
    "current_node_id": "agent_1",
    "progress": 45.5,
    "started_at": "2026-03-26T15:00:00Z",
    "nodes": [
      {
        "node_id": "start_1",
        "status": "success",
        "completed_at": "2026-03-26T15:00:01Z"
      },
      {
        "node_id": "agent_1",
        "status": "running",
        "started_at": "2026-03-26T15:00:02Z"
      }
    ]
  }
}
```

#### 6.4 暂停项目执行
```http
POST /api/v1/projects/{id}/pause
```

#### 6.5 恢复项目执行
```http
POST /api/v1/projects/{id}/resume
```

#### 6.6 重试失败节点
```http
POST /api/v1/projects/{id}/retry
```

**请求体**：
```json
{
  "node_id": "agent_1",
  "retry_all": false  // true表示重试所有失败节点
}
```

#### 6.7 获取项目执行日志
```http
GET /api/v1/projects/{id}/logs?node_id=agent_1&status=failed
```

#### 6.8 获取项目文件列表
```http
GET /api/v1/projects/{id}/files
```

**响应**：
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "files": [
      {
        "path": "需求文档/需求规格说明书.md",
        "size": 15000,
        "created_at": "2026-03-26T15:05:00Z"
      },
      {
        "path": "架构设计/数据库设计.json",
        "size": 3000,
        "created_at": "2026-03-26T15:10:00Z"
      },
      {
        "path": "前端代码/src/components/Index.vue",
        "size": 5000,
        "created_at": "2026-03-26T15:15:00Z"
      }
    ]
  }
}
```

#### 6.9 下载项目文件
```http
GET /api/v1/projects/{id}/download
```

**响应**：返回 ZIP 文件流

---

### 7. 系统设置接口

#### 7.1 获取系统设置
```http
GET /api/v1/settings
```

#### 7.2 更新系统设置
```http
PUT /api/v1/settings
```

**请求体**：
```json
{
  "language": "zh-CN",
  "theme": "dark",
  "log_level": "INFO",
  "log_retention_days": 30,
  "auto_save_interval": 30,
  "record_model_calls": false
}
```

#### 7.3 数据备份
```http
POST /api/v1/backup
```

**响应**：
```json
{
  "code": 200,
  "message": "备份成功",
  "data": {
    "download_url": "/api/v1/downloads/backup_20260326.json"
  }
}
```

#### 7.4 数据恢复
```http
POST /api/v1/restore
```

**请求体**（multipart/form-data）：
```
file: <backup.json>
```

---

## 四、错误码规范

| 错误码 | 说明 | 示例场景 |
|--------|------|----------|
| 200 | 成功 | 请求成功 |
| 400 | 请求参数错误 | 缺少必填字段、格式错误 |
| 401 | 未授权 | 未登录、token失效 |
| 403 | 无权限 | 无权访问该资源 |
| 404 | 资源不存在 | 模型不存在、流程不存在 |
| 409 | 资源冲突 | 模型名称重复、智能体已被引用 |
| 422 | 业务逻辑错误 | 流程校验失败、模型调用失败 |
| 500 | 服务器内部错误 | 数据库错误、未知异常 |
| 503 | 服务不可用 | 模型调用失败、外部服务不可用 |

---

## 五、后端开发建议

### 1. 项目结构建议
```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py                 # FastAPI 应用入口
│   ├── config.py               # 配置文件
│   ├── database.py             # 数据库连接
│   ├── models/                 # SQLAlchemy 模型
│   │   ├── __init__.py
│   │   ├── user.py
│   │   ├── model.py
│   │   ├── agent.py
│   │   └── ...
│   ├── schemas/                # Pydantic 模型（请求/响应）
│   │   ├── __init__.py
│   │   ├── user.py
│   │   ├── model.py
│   │   └── ...
│   ├── api/                    # API 路由
│   │   ├── __init__.py
│   │   ├── auth.py
│   │   ├── models.py
│   │   ├── agents.py
│   │   └── ...
│   ├── services/               # 业务逻辑层
│   │   ├── __init__.py
│   │   ├── model_service.py
│   │   ├── agent_service.py
│   │   └── ...
│   ├── utils/                  # 工具函数
│   │   ├── __init__.py
│   │   ├── security.py         # 加密/解密
│   │   ├── logger.py           # 日志
│   │   └── ...
│   └── core/                   # 核心功能
│       ├── __init__.py
│       ├── model_caller.py     # 模型统一调用封装
│       ├── flow_executor.py    # 流程执行引擎
│       └── ...
├── requirements.txt
└── README.md
```

### 2. 核心功能实现建议

#### 模型统一调用封装（core/model_caller.py）
```python
from typing import Optional, Dict, Any
import httpx
from app.config import settings

class ModelCaller:
    """模型统一调用封装"""
    
    async def call(
        self,
        model_id: int,
        system_prompt: str,
        user_prompt: str,
        temperature: Optional[float] = None,
        stream: bool = False
    ) -> Dict[str, Any]:
        """
        统一模型调用接口
        
        Args:
            model_id: 模型ID
            system_prompt: 系统提示词
            user_prompt: 用户输入
            temperature: 温度值（可选）
            stream: 是否流式返回
            
        Returns:
            {
                "content": "响应内容",
                "tokens_used": 1500,
                "duration": 3500
            }
        """
        # 1. 从数据库获取模型配置
        # 2. 根据模型类型（OpenAI/本地）调用对应接口
        # 3. 自动重试、错误处理
        # 4. 记录调用日志
        pass
```

#### 流程执行引擎（core/flow_executor.py）
```python
from typing import Dict, Any, List
import asyncio

class FlowExecutor:
    """流程执行引擎"""
    
    async def execute(
        self,
        flow_id: int,
        project_id: int,
        initial_variables: Dict[str, Any]
    ) -> None:
        """
        执行流程
        
        Args:
            flow_id: 流程ID
            project_id: 项目ID
            initial_variables: 初始变量
        """
        # 1. 加载流程配置
        # 2. 按拓扑顺序执行节点
        # 3. 传递上下文变量
        # 4. 记录执行日志
        # 5. 处理异常情况
        pass
    
    async def execute_node(
        self,
        node: Dict[str, Any],
        context: Dict[str, Any]
    ) -> Dict[str, Any]:
        """执行单个节点"""
        node_type = node["type"]
        
        if node_type == "start":
            return await self._execute_start_node(node, context)
        elif node_type == "agent":
            return await self._execute_agent_node(node, context)
        elif node_type == "end":
            return await self._execute_end_node(node, context)
        # ... 其他节点类型
        pass
```

### 3. 性能优化建议

- **异步 I/O**：所有外部调用（模型、文件读写）使用 async/await
- **连接池**：使用 httpx.AsyncClient 连接池复用 HTTP 连接
- **数据库优化**：
  - 为常用查询字段添加索引（如 model_id, created_at）
  - 使用分页查询避免大量数据加载
- **缓存**：
  - 使用内存缓存（如 functools.lru_cache）缓存常用配置
  - 流程配置缓存（避免每次从数据库加载）

### 4. 安全性建议

- **API Key 加密**：使用 AES-256 加密存储
- **密码加密**：使用 bcrypt 加密用户密码
- **JWT Token**：使用 PyJWT 生成和验证 token
- **输入验证**：所有输入使用 Pydantic 验证
- **SQL 注入防护**：使用 SQLAlchemy ORM，避免原生 SQL
- **日志脱敏**：不记录敏感信息（API Key、密码）

---

## 六、开发排期建议

### 后端 P0 功能（4-6 周）

**第 1-2 周：基础架构**
- 项目初始化（FastAPI + SQLAlchemy + SQLite）
- 数据库设计与迁移
- 认证接口（登录/登出）
- 大模型管理接口（增删改查/测试/调用封装）

**第 3-4 周：核心功能**
- 智能体管理接口（创建/绑定模型/执行测试）
- 技能系统接口（技能库/安装到智能体）
- 流程编排接口（保存/加载/校验）
- 项目执行接口（创建/执行/日志）

**第 5-6 周：完善与测试**
- 流程执行引擎（节点执行/上下文传递）
- 文件生成与管理
- 错误处理与日志记录
- 接口测试与文档完善

---

**文档状态**：待小武确认  
**下一步**：确认后启动后端开发
