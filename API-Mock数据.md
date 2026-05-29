# AI项目开发平台 - API Mock 数据

**用途**：前端开发时，后端接口未完成前使用 Mock 数据  
**使用方式**：前端可以使用 Mock.js 或直接在代码中返回这些数据  
**更新时间**：2026年03月26日

---

## 一、Mock 数据配置

### 使用 Mock.js（推荐）

#### 1. 安装 Mock.js
```bash
npm install mockjs @types/mockjs --save-dev
```

#### 2. 创建 Mock 配置文件
创建 `src/mock/index.ts`：
```typescript
import Mock from 'mockjs'

// 设置延迟响应（模拟网络延迟）
Mock.setup({
  timeout: '200-600'
})

// 用户相关 Mock
Mock.mock('/api/v1/auth/login', 'post', (options: any) => {
  const { username, password } = JSON.parse(options.body)
  
  if (username === 'admin' && password === '123456') {
    return {
      code: 200,
      message: 'success',
      data: {
        access_token: Mock.Random.guid(),
        token_type: 'bearer',
        expires_in: 604800
      }
    }
  } else {
    return {
      code: 401,
      message: '用户名或密码错误',
      data: null
    }
  }
})

Mock.mock('/api/v1/auth/me', 'get', {
  code: 200,
  message: 'success',
  data: {
    id: 1,
    username: 'admin',
    avatar: 'https://via.placeholder.com/32',
    email: 'admin@example.com',
    created_at: '2026-03-26T10:00:00Z',
    last_login_at: '2026-03-26T15:00:00Z'
  }
})

// 模型相关 Mock
Mock.mock(/\/api\/v1\/models(\?.*)?$/, 'get', (options: any) => {
  const page = parseInt(new URL('http://example.com' + options.url).searchParams.get('page') || '1')
  const pageSize = parseInt(new URL('http://example.com' + options.url).searchParams.get('page_size') || '20')
  
  const models = []
  for (let i = 0; i < pageSize; i++) {
    models.push({
      id: (page - 1) * pageSize + i + 1,
      name: Mock.Random.pick(['GPT-4o 通用', 'DeepSeek 代码专用', 'Claude 3 Sonnet', '本地 Llama3', '通义千问']),
      model_identifier: Mock.Random.pick(['gpt-4o', 'deepseek-chat', 'claude-3-sonnet', 'llama3:8b', 'qwen-turbo']),
      provider: Mock.Random.pick(['openai', 'deepseek', 'anthropic', 'ollama', 'alibaba']),
      usage_tags: Mock.Random.shuffle(['通用对话', '代码生成', '文档生成', '架构设计']).slice(0, Mock.Random.integer(1, 3)),
      description: Mock.Random.csentence(10, 30),
      is_enabled: Mock.Random.boolean(),
      is_default: Mock.Random.boolean(),
      test_status: Mock.Random.pick(['success', 'failed', null]),
      last_test_at: Mock.Random.datetime('yyyy-MM-dd HH:mm:ss'),
      today_calls: Mock.Random.integer(0, 100),
      total_calls: Mock.Random.integer(0, 1000),
      last_call_at: Mock.Random.datetime('yyyy-MM-dd HH:mm:ss'),
      created_at: Mock.Random.datetime('yyyy-MM-dd HH:mm:ss')
    })
  }
  
  return {
    code: 200,
    message: 'success',
    data: {
      total: 50,
      page,
      page_size: pageSize,
      items: models
    }
  }
})

Mock.mock('/api/v1/models', 'post', {
  code: 200,
  message: 'success',
  data: {
    id: Mock.Random.integer(1, 100),
    name: Mock.Random.pick(['新模型', '测试模型']),
    created_at: Mock.Random.datetime('yyyy-MM-dd HH:mm:ss')
  }
})

Mock.mock(/\/api\/v1\/models\/\d+$/, 'put', {
  code: 200,
  message: 'success',
  data: {
    id: Mock.Random.integer(1, 100),
    name: '更新后的模型',
    updated_at: Mock.Random.datetime('yyyy-MM-dd HH:mm:ss')
  }
})

Mock.mock(/\/api\/v1\/models\/\d+$/, 'delete', {
  code: 200,
  message: '模型删除成功',
  data: null
})

Mock.mock(/\/api\/v1\/models\/\d+\/test$/, 'post', {
  code: 200,
  message: '模型连通正常',
  data: {
    response: '测试成功',
    duration: Mock.Random.integer(500, 3000),
    tokens_used: Mock.Random.integer(5, 20)
  }
})

Mock.mock('/api/v1/model/chat', 'post', {
  code: 200,
  message: 'success',
  data: {
    content: '# 个人博客系统需求规格说明书\n\n## 1. 产品概述\n\n本系统是一个简单的个人博客系统...',
    tokens_used: Mock.Random.integer(1000, 3000),
    duration: Mock.Random.integer(2000, 5000)
  }
})

// 在 main.ts 中引入
// import './mock'
```

---

## 二、静态 Mock 数据

如果不使用 Mock.js，可以直接使用以下静态数据。

### 1. 认证相关

#### 登录成功
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "token_type": "bearer",
    "expires_in": 604800
  }
}
```

#### 登录失败
```json
{
  "code": 401,
  "message": "用户名或密码错误",
  "data": null
}
```

#### 获取当前用户信息
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 1,
    "username": "admin",
    "avatar": "https://via.placeholder.com/32",
    "email": "admin@example.com",
    "created_at": "2026-03-26T10:00:00Z",
    "last_login_at": "2026-03-26T15:00:00Z"
  }
}
```

---

### 2. 模型管理相关

#### 获取模型列表
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "total": 3,
    "page": 1,
    "page_size": 20,
    "items": [
      {
        "id": 1,
        "name": "GPT-4o 通用",
        "model_identifier": "gpt-4o",
        "provider": "openai",
        "usage_tags": ["通用对话", "代码生成"],
        "description": "GPT-4o 通用模型，适合大多数场景",
        "is_enabled": true,
        "is_default": true,
        "test_status": "success",
        "last_test_at": "2026-03-26T14:00:00Z",
        "today_calls": 15,
        "total_calls": 150,
        "last_call_at": "2026-03-26T15:00:00Z",
        "created_at": "2026-03-20T10:00:00Z"
      },
      {
        "id": 2,
        "name": "DeepSeek 代码专用",
        "model_identifier": "deepseek-chat",
        "provider": "deepseek",
        "usage_tags": ["代码生成"],
        "description": "DeepSeek-V2 适合代码生成，响应速度快",
        "is_enabled": true,
        "is_default": false,
        "test_status": "success",
        "last_test_at": "2026-03-26T13:00:00Z",
        "today_calls": 8,
        "total_calls": 80,
        "last_call_at": "2026-03-26T14:30:00Z",
        "created_at": "2026-03-21T09:00:00Z"
      },
      {
        "id": 3,
        "name": "本地 Llama3",
        "model_identifier": "llama3:8b",
        "provider": "ollama",
        "usage_tags": ["通用对话"],
        "description": "本地部署的 Llama3 8B 模型",
        "is_enabled": false,
        "is_default": false,
        "test_status": null,
        "last_test_at": null,
        "today_calls": 0,
        "total_calls": 0,
        "last_call_at": null,
        "created_at": "2026-03-22T11:00:00Z"
      }
    ]
  }
}
```

#### 创建模型
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 4,
    "name": "新模型",
    "model_identifier": "new-model",
    "provider": "custom",
    "created_at": "2026-03-26T16:00:00Z"
  }
}
```

#### 更新模型
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 1,
    "name": "GPT-4o 通用（已更新）",
    "updated_at": "2026-03-26T16:00:00Z"
  }
}
```

#### 删除模型
```json
{
  "code": 200,
  "message": "模型删除成功",
  "data": null
}
```

#### 测试模型连通性（成功）
```json
{
  "code": 200,
  "message": "模型连通正常",
  "data": {
    "response": "测试成功",
    "duration": 1234,
    "tokens_used": 10
  }
}
```

#### 测试模型连通性（失败）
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

---

### 3. 智能体管理相关

#### 获取智能体列表
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "total": 6,
    "page": 1,
    "page_size": 20,
    "items": [
      {
        "id": 1,
        "name": "需求分析师智能体",
        "category": "需求类",
        "description": "梳理用户需求，生成规范需求文档",
        "model_id": 1,
        "model_name": "GPT-4o 通用",
        "system_prompt": "你是专业的需求分析师，基于用户输入的需求内容...",
        "is_enabled": true,
        "is_template": true,
        "created_at": "2026-03-20T10:00:00Z"
      },
      {
        "id": 2,
        "name": "架构设计师",
        "category": "设计类",
        "description": "设计项目技术栈、数据库结构、接口文档",
        "model_id": 1,
        "model_name": "GPT-4o 通用",
        "system_prompt": "你是资深架构师，基于需求文档设计项目架构...",
        "is_enabled": true,
        "is_template": true,
        "created_at": "2026-03-20T10:00:00Z"
      },
      {
        "id": 3,
        "name": "前端开发智能体",
        "category": "开发类",
        "description": "生成前端完整代码（Vue3/React/HTML）",
        "model_id": 2,
        "model_name": "DeepSeek 代码专用",
        "system_prompt": "你是前端开发工程师，基于架构设计和需求...",
        "is_enabled": true,
        "is_template": true,
        "created_at": "2026-03-20T10:00:00Z"
      }
    ]
  }
}
```

#### 创建智能体
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 7,
    "name": "自定义智能体",
    "category": "开发类",
    "created_at": "2026-03-26T16:00:00Z"
  }
}
```

---

### 4. 技能管理相关

#### 获取技能列表
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "total": 14,
    "page": 1,
    "page_size": 20,
    "items": [
      {
        "id": 1,
        "name": "需求分析",
        "category": "需求",
        "description": "识别用户需求，提取功能点、非功能需求、业务流程",
        "version": "1.0.0",
        "output_format": "markdown",
        "is_enabled": true,
        "is_builtin": true,
        "created_at": "2026-03-20T10:00:00Z"
      },
      {
        "id": 2,
        "name": "需求文档生成",
        "category": "需求",
        "description": "生成结构化《需求规格说明书》",
        "version": "1.0.0",
        "output_format": "markdown",
        "is_enabled": true,
        "is_builtin": true,
        "created_at": "2026-03-20T10:00:00Z"
      },
      {
        "id": 3,
        "name": "数据库设计",
        "category": "架构",
        "description": "设计数据库表结构（字段、类型、约束、索引、关系）",
        "version": "1.0.0",
        "output_format": "json",
        "is_enabled": true,
        "is_builtin": true,
        "created_at": "2026-03-20T10:00:00Z"
      }
    ]
  }
}
```

---

### 5. 流程编排相关

#### 获取流程列表
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "total": 2,
    "page": 1,
    "page_size": 20,
    "items": [
      {
        "id": 1,
        "name": "Web全栈项目开发流程",
        "description": "从需求到部署的完整开发流程",
        "version": "1.0.0",
        "is_template": true,
        "created_at": "2026-03-20T10:00:00Z"
      },
      {
        "id": 2,
        "name": "后端API项目流程",
        "description": "从需求到部署的后端开发流程",
        "version": "1.0.0",
        "is_template": true,
        "created_at": "2026-03-20T10:00:00Z"
      }
    ]
  }
}
```

#### 获取流程详情
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 1,
    "name": "Web全栈项目开发流程",
    "description": "从需求到部署的完整开发流程",
    "version": "1.0.0",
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
          "agent_name": "需求分析师智能体",
          "skill_ids": [1, 2],
          "timeout": 60,
          "max_retries": 2,
          "output_variable": "需求文档"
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
      {"name": "需求文档", "type": "text", "scope": "global"}
    ],
    "created_at": "2026-03-20T10:00:00Z"
  }
}
```

---

### 6. 项目执行相关

#### 获取项目列表
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "total": 2,
    "page": 1,
    "page_size": 20,
    "items": [
      {
        "id": 1,
        "name": "个人博客系统",
        "description": "一个简单的个人博客系统",
        "flow_id": 1,
        "flow_name": "Web全栈项目开发流程",
        "status": "completed",
        "progress": 100,
        "started_at": "2026-03-25T10:00:00Z",
        "completed_at": "2026-03-25T11:30:00Z",
        "total_time": 5400,
        "created_at": "2026-03-25T09:00:00Z"
      },
      {
        "id": 2,
        "name": "待办事项系统",
        "description": "一个简单的待办事项管理系统",
        "flow_id": 1,
        "flow_name": "Web全栈项目开发流程",
        "status": "running",
        "progress": 45,
        "started_at": "2026-03-26T14:00:00Z",
        "completed_at": null,
        "total_time": null,
        "created_at": "2026-03-26T13:00:00Z"
      }
    ]
  }
}
```

#### 获取项目执行日志
```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": 1,
      "project_id": 1,
      "node_id": "start_1",
      "node_name": "开始节点",
      "status": "success",
      "started_at": "2026-03-25T10:00:01Z",
      "completed_at": "2026-03-25T10:00:01Z",
      "duration": 100
    },
    {
      "id": 2,
      "project_id": 1,
      "node_id": "agent_1",
      "node_name": "需求分析师智能体",
      "status": "success",
      "started_at": "2026-03-25T10:00:02Z",
      "completed_at": "2026-03-25T10:00:35Z",
      "duration": 33000,
      "output_text": "# 个人博客系统需求规格说明书\n\n## 1. 产品概述...",
      "tokens_used": 1500
    }
  ]
}
```

---

### 7. 统一模型调用接口

#### 调用模型（非流式）
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "content": "# 个人博客系统需求规格说明书\n\n## 1. 产品概述\n\n本系统是一个简单的个人博客系统，支持用户注册登录、发布文章、评论等功能。\n\n## 2. 功能需求\n\n### 2.1 用户管理\n- 用户注册\n- 用户登录\n- 用户信息管理\n\n### 2.2 文章管理\n- 发布文章\n- 编辑文章\n- 删除文章\n- 查看文章列表\n\n### 2.3 评论管理\n- 发表评论\n- 删除评论\n\n## 3. 非功能需求\n\n### 3.1 性能需求\n- 页面加载时间 < 2秒\n- 支持并发用户 100+\n\n### 3.2 安全需求\n- 用户密码加密存储\n- 防止 SQL 注入\n- XSS 防护",
    "tokens_used": 1500,
    "duration": 3500
  }
}
```

#### 调用模型（流式）
```
data: {"content": "# 个人博客系统需求规格说明书\n\n", "done": false}
data: {"content": "## 1. 产品概述\n\n", "done": false}
data: {"content": "本系统是一个简单的个人博客系统...", "done": false}
data: {"content": "## 2. 功能需求\n\n", "done": false}
data: {"content": "### 2.1 用户管理\n- 用户注册\n- 用户登录\n...", "done": true}
```

---

## 三、错误响应示例

### 400 错误（请求参数错误）
```json
{
  "code": 400,
  "message": "模型名称不能为空",
  "data": null
}
```

### 401 错误（未授权）
```json
{
  "code": 401,
  "message": "未授权，请先登录",
  "data": null
}
```

### 403 错误（无权限）
```json
{
  "code": 403,
  "message": "无权限访问该资源",
  "data": null
}
```

### 404 错误（资源不存在）
```json
{
  "code": 404,
  "message": "模型不存在",
  "data": null
}
```

### 409 错误（资源冲突）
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

### 500 错误（服务器内部错误）
```json
{
  "code": 500,
  "message": "服务器内部错误，请稍后重试",
  "data": null
}
```

---

## 四、使用建议

### 1. 开发环境配置
在 `src/utils/request.ts` 中，根据环境变量切换 Mock 和真实接口：
```typescript
const service = axios.create({
  baseURL: import.meta.env.PROD 
    ? 'https://api.example.com/api/v1' 
    : import.meta.env.VITE_USE_MOCK === 'true'
      ? '' // 使用 Mock
      : 'http://localhost:3000/api/v1', // 使用真实后端
  timeout: 30000,
})
```

### 2. 环境变量配置
创建 `.env.development`：
```
VITE_USE_MOCK=true
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

创建 `.env.production`：
```
VITE_USE_MOCK=false
VITE_API_BASE_URL=https://api.example.com/api/v1
```

### 3. Mock.js 使用
在 `src/main.ts` 中：
```typescript
// 仅在开发环境且启用 Mock 时加载
if (import.meta.env.DEV && import.meta.env.VITE_USE_MOCK === 'true') {
  import('./mock')
}
```

---

**Mock 数据准备完成！前端可以开始使用这些数据进行开发了！✅**
