# AI项目开发平台 - 前端技术选型文档

**文档版本**：V1.0  
**创建日期**：2026年03月26日  
**创建人**：小文（产品经理）  
**审核人**：小崔（前端开发）

---

## 一、技术栈选型

### 核心框架
- **Vue 3.4+**：渐进式 JavaScript 框架
- **TypeScript 5.0+**：类型安全的 JavaScript 超集
- **Vite 5.0+**：下一代前端构建工具

### UI 组件库
- **Element Plus 2.5+**：基于 Vue 3 的组件库
- **Element Plus Icons**：图标库

### 状态管理
- **Pinia 2.1+**：Vue 3 官方推荐的状态管理库

### 路由管理
- **Vue Router 4.2+**：Vue 3 官方路由

### HTTP 客户端
- **Axios 1.6+**：基于 Promise 的 HTTP 客户端

### 流程编排核心库
- **Vue Flow 1.33+**：基于 Vue 3 的流程图库（核心）
- **@vue-flow/core**：核心功能
- **@vue-flow/background**：背景网格
- **@vue-flow/controls**：缩放/居中控制
- **@vue-flow/minimap**：缩略图
- **dagre**：自动布局算法

### 代码编辑器
- **Monaco Editor 0.45+**：VS Code 的核心编辑器
- **@monaco-editor/loader**：Monaco Editor 加载器

### Markdown 编辑器
- **vditor 3.10+**：浏览器端 Markdown 编辑器（支持实时预览）

### 工具库
- **Lodash-es 4.17+**：实用工具库（ES Module 版本）
- **Day.js 1.11+**：日期时间处理库
- **FileSaver.js 2.0+**：文件下载库
- **JSZip 3.10+**：ZIP 文件处理库

### 样式方案
- **Sass/SCSS**：CSS 预处理器
- **Tailwind CSS 3.4+**（可选）：原子化 CSS 框架

### 代码规范
- **ESLint 8.56+**：代码检查工具
- **Prettier 3.2+**：代码格式化工具
- **@typescript-eslint/eslint-plugin**：TypeScript ESLint 插件
- **eslint-plugin-vue**：Vue ESLint 插件

---

## 二、技术选型理由

### 为什么选择 Vue 3 + Vite？
- **性能优秀**：Vue 3 的 Composition API 和响应式系统性能更好
- **开发体验**：Vite 提供极速的开发服务器启动和热更新
- **生态成熟**：Vue 3 生态已非常成熟，社区活跃
- **TypeScript 支持**：Vue 3 + TypeScript 配合良好

### 为什么选择 Element Plus？
- **组件丰富**：提供 60+ 高质量组件，覆盖常见场景
- **Vue 3 原生支持**：基于 Vue 3 开发，性能优秀
- **设计统一**：统一的设计语言，减少设计成本
- **中文友好**：中文文档完善，社区活跃

### 为什么选择 Vue Flow？
- **Vue 3 原生支持**：专为 Vue 3 设计，性能优秀
- **功能强大**：支持拖拽、缩放、自定义节点、自动布局
- **文档完善**：详细的文档和示例
- **社区活跃**：GitHub 11k+ stars，持续维护
- **轻量级**：核心功能简洁，易于扩展

### 为什么选择 Monaco Editor？
- **VS Code 同款**：VS Code 的核心编辑器，功能强大
- **多语言支持**：支持 80+ 编程语言的语法高亮
- **智能提示**：支持代码补全、错误提示、格式化
- **高度可定制**：支持主题、快捷键、插件扩展

---

## 三、项目结构设计

```
frontend/
├── public/
│   └── favicon.ico
├── src/
│   ├── main.ts                 # 应用入口
│   ├── App.vue                 # 根组件
│   ├── env.d.ts                # 环境变量类型定义
│   │
│   ├── api/                    # API 接口
│   │   ├── index.ts            # Axios 实例配置
│   │   ├── auth.ts             # 认证接口
│   │   ├── model.ts            # 模型管理接口
│   │   ├── agent.ts            # 智能体管理接口
│   │   ├── skill.ts            # 技能管理接口
│   │   ├── flow.ts             # 流程编排接口
│   │   └── project.ts          # 项目执行接口
│   │
│   ├── assets/                 # 静态资源
│   │   ├── images/
│   │   └── styles/
│   │       ├── index.scss      # 全局样式
│   │       ├── variables.scss  # 样式变量
│   │       └── mixins.scss     # 样式混入
│   │
│   ├── components/             # 通用组件
│   │   ├── common/             # 基础组件
│   │   │   ├── Button.vue
│   │   │   ├── Input.vue
│   │   │   └── Modal.vue
│   │   ├── layout/             # 布局组件
│   │   │   ├── Header.vue
│   │   │   ├── Sidebar.vue
│   │   │   └── MainLayout.vue
│   │   └── flow/               # 流程编排组件
│   │       ├── FlowCanvas.vue  # 流程画布
│   │       ├── NodePanel.vue   # 节点面板
│   │       ├── StartNode.vue   # 开始节点
│   │       ├── AgentNode.vue   # 智能体节点
│   │       └── EndNode.vue     # 结束节点
│   │
│   ├── composables/            # 组合式函数
│   │   ├── useAuth.ts          # 认证相关
│   │   ├── useFlow.ts          # 流程编排相关
│   │   └── useNotification.ts  # 通知相关
│   │
│   ├── directives/             # 自定义指令
│   │   └── clickOutside.ts
│   │
│   ├── router/                 # 路由配置
│   │   └── index.ts
│   │
│   ├── stores/                 # Pinia 状态管理
│   │   ├── index.ts
│   │   ├── auth.ts             # 认证状态
│   │   ├── model.ts            # 模型管理状态
│   │   ├── agent.ts            # 智能体管理状态
│   │   ├── skill.ts            # 技能管理状态
│   │   ├── flow.ts             # 流程编排状态
│   │   └── project.ts          # 项目执行状态
│   │
│   ├── types/                  # TypeScript 类型定义
│   │   ├── api.d.ts            # API 响应类型
│   │   ├── model.d.ts          # 模型类型
│   │   ├── agent.d.ts          # 智能体类型
│   │   ├── skill.d.ts          # 技能类型
│   │   ├── flow.d.ts           # 流程类型
│   │   └── project.d.ts        # 项目类型
│   │
│   ├── utils/                  # 工具函数
│   │   ├── request.ts          # HTTP 请求封装
│   │   ├── storage.ts          # 本地存储
│   │   ├── format.ts           # 格式化工具
│   │   └── validate.ts         # 验证工具
│   │
│   └── views/                  # 页面组件
│       ├── login/              # 登录页
│       │   └── LoginView.vue
│       ├── dashboard/          # 首页
│       │   └── DashboardView.vue
│       ├── models/             # 模型管理
│       │   ├── ModelsView.vue
│       │   └── ModelForm.vue
│       ├── agents/             # 智能体管理
│       │   ├── AgentsView.vue
│       │   └── AgentForm.vue
│       ├── skills/             # 技能管理
│       │   ├── SkillsView.vue
│       │   └── SkillForm.vue
│       ├── flows/              # 流程编排
│       │   ├── FlowsView.vue
│       │   ├── FlowEditor.vue
│       │   └── FlowTemplate.vue
│       ├── projects/           # 项目执行
│       │   ├── ProjectsView.vue
│       │   ├── ProjectDetail.vue
│       │   └── ProjectFiles.vue
│       └── settings/           # 系统设置
│           └── SettingsView.vue
│
├── .eslintrc.cjs               # ESLint 配置
├── .prettierrc                 # Prettier 配置
├── tsconfig.json               # TypeScript 配置
├── vite.config.ts              # Vite 配置
├── package.json
└── README.md
```

---

## 四、核心功能实现方案

### 1. 流程编排画布（Vue Flow）

#### 节点类型定义

```typescript
// types/flow.d.ts

import type { Node } from '@vue-flow/core'

// 开始节点
export interface StartNodeData {
  variables: Array<{
    name: string
    type: 'string' | 'text' | 'number' | 'boolean'
    default_value: string
  }>
}

// 智能体执行节点
export interface AgentNodeData {
  agent_id: number
  agent_name: string
  skill_ids: number[]
  timeout: number
  max_retries: number
  output_variable?: string
}

// 条件分支节点
export interface ConditionNodeData {
  conditions: Array<{
    expression: string  // 如 "{{审核结果}} == '通过'"
    target_node_id: string
  }>
  default_target: string
}

// 人工审核节点
export interface ReviewNodeData {
  timeout: number
  timeout_action: 'pass' | 'reject'
  reject_target_node_id?: string
}

// 结束节点
export interface EndNodeData {
  actions: Array<'download' | 'notify'>
}

// 统一节点类型
export type FlowNode = Node<
  StartNodeData | AgentNodeData | ConditionNodeData | ReviewNodeData | EndNodeData
>
```

#### 流程画布组件

```vue
<!-- components/flow/FlowCanvas.vue -->

<template>
  <div class="flow-canvas">
    <VueFlow
      v-model:nodes="nodes"
      v-model:edges="edges"
      :default-viewport="{ zoom: 1, x: 0, y: 0 }"
      :min-zoom="0.2"
      :max-zoom="4"
      @node-click="handleNodeClick"
      @connect="handleConnect"
    >
      <!-- 背景网格 -->
      <Background />
      
      <!-- 缩放控制 -->
      <Controls />
      
      <!-- 缩略图 -->
      <MiniMap />
      
      <!-- 自定义节点 -->
      <template #node-start="nodeProps">
        <StartNode :data="nodeProps.data" />
      </template>
      
      <template #node-agent="nodeProps">
        <AgentNode :data="nodeProps.data" />
      </template>
      
      <template #node-condition="nodeProps">
        <ConditionNode :data="nodeProps.data" />
      </template>
      
      <template #node-review="nodeProps">
        <ReviewNode :data="nodeProps.data" />
      </template>
      
      <template #node-end="nodeProps">
        <EndNode :data="nodeProps.data" />
      </template>
    </VueFlow>
    
    <!-- 节点配置面板（右侧抽屉） -->
    <el-drawer
      v-model="configDrawerVisible"
      title="节点配置"
      direction="rtl"
      size="400px"
    >
      <NodeConfig :node="selectedNode" @save="handleSaveConfig" />
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { VueFlow } from '@vue-flow/core'
import { Background } from '@vue-flow/background'
import { Controls } from '@vue-flow/controls'
import { MiniMap } from '@vue-flow/minimap'
import '@vue-flow/core/dist/style.css'
import '@vue-flow/core/dist/theme-default.css'
import StartNode from './StartNode.vue'
import AgentNode from './AgentNode.vue'
// ... 其他节点组件

const nodes = ref([])
const edges = ref([])
const selectedNode = ref(null)
const configDrawerVisible = ref(false)

const handleNodeClick = (event) => {
  selectedNode.value = event.node
  configDrawerVisible.value = true
}

const handleConnect = (params) => {
  // 添加连线逻辑
  edges.value.push({
    id: `edge-${Date.now()}`,
    source: params.source,
    target: params.target,
    type: 'smoothstep'
  })
}

const handleSaveConfig = (config) => {
  // 保存节点配置
  const index = nodes.value.findIndex(n => n.id === selectedNode.value.id)
  if (index !== -1) {
    nodes.value[index].data = config
  }
  configDrawerVisible.value = false
}
</script>

<style scoped lang="scss">
.flow-canvas {
  width: 100%;
  height: 100vh;
}
</style>
```

#### 自定义节点示例（智能体节点）

```vue
<!-- components/flow/AgentNode.vue -->

<template>
  <div class="agent-node">
    <div class="node-header">
      <el-icon><User /></el-icon>
      <span>{{ data.agent_name || '智能体节点' }}</span>
    </div>
    <div class="node-body">
      <div class="info-item">
        <span class="label">智能体:</span>
        <span class="value">{{ data.agent_name || '未选择' }}</span>
      </div>
      <div class="info-item">
        <span class="label">技能数:</span>
        <span class="value">{{ data.skill_ids?.length || 0 }}</span>
      </div>
    </div>
    <!-- 连接点 -->
    <Handle type="target" :position="Position.Left" />
    <Handle type="source" :position="Position.Right" />
  </div>
</template>

<script setup lang="ts">
import { Position, Handle } from '@vue-flow/core'
import { User } from '@element-plus/icons-vue'

interface Props {
  data: {
    agent_id?: number
    agent_name?: string
    skill_ids?: number[]
    timeout?: number
    max_retries?: number
  }
}

defineProps<Props>()
</script>

<style scoped lang="scss">
.agent-node {
  padding: 10px;
  background: white;
  border: 2px solid #409eff;
  border-radius: 8px;
  min-width: 200px;
  
  .node-header {
    display: flex;
    align-items: center;
    gap: 5px;
    font-weight: bold;
    margin-bottom: 8px;
  }
  
  .node-body {
    font-size: 12px;
    
    .info-item {
      display: flex;
      justify-content: space-between;
      margin: 4px 0;
      
      .label {
        color: #666;
      }
      
      .value {
        font-weight: 500;
      }
    }
  }
}
</style>
```

---

### 2. 代码编辑器（Monaco Editor）

#### 代码编辑器组件

```vue
<!-- components/common/CodeEditor.vue -->

<template>
  <div class="code-editor">
    <div class="editor-toolbar">
      <el-select v-model="currentLanguage" placeholder="选择语言" size="small">
        <el-option label="JavaScript" value="javascript" />
        <el-option label="TypeScript" value="typescript" />
        <el-option label="Python" value="python" />
        <el-option label="Vue" value="vue" />
        <el-option label="JSON" value="json" />
        <el-option label="Markdown" value="markdown" />
      </el-select>
      
      <el-button size="small" @click="formatCode">
        <el-icon><DocumentChecked /></el-icon>
        格式化
      </el-button>
      
      <el-button size="small" @click="saveFile">
        <el-icon><DocumentChecked /></el-icon>
        保存
      </el-button>
    </div>
    
    <div ref="editorContainer" class="editor-container"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, onBeforeUnmount } from 'vue'
import * as monaco from 'monaco-editor'
import { DocumentChecked } from '@element-plus/icons-vue'

interface Props {
  modelValue: string
  language?: string
  theme?: 'vs' | 'vs-dark'
  readOnly?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  language: 'javascript',
  theme: 'vs-dark',
  readOnly: false
})

const emit = defineEmits(['update:modelValue', 'save'])

const editorContainer = ref<HTMLElement>()
const currentLanguage = ref(props.language)
let editor: monaco.editor.IStandaloneCodeEditor | null = null

onMounted(() => {
  if (editorContainer.value) {
    editor = monaco.editor.create(editorContainer.value, {
      value: props.modelValue,
      language: props.language,
      theme: props.theme,
      readOnly: props.readOnly,
      automaticLayout: true,
      fontSize: 14,
      minimap: { enabled: true },
      scrollBeyondLastLine: false,
      lineNumbers: 'on',
      renderWhitespace: 'selection',
      tabSize: 2
    })
    
    // 监听内容变化
    editor.onDidChangeModelContent(() => {
      emit('update:modelValue', editor?.getValue() || '')
    })
    
    // 监听语言变化
    watch(currentLanguage, (newLang) => {
      monaco.editor.setModelLanguage(editor?.getModel()!, newLang)
    })
  }
})

onBeforeUnmount(() => {
  editor?.dispose()
})

const formatCode = () => {
  editor?.getAction('editor.action.formatDocument')?.run()
}

const saveFile = () => {
  emit('save', editor?.getValue())
}

// 暴露方法给父组件
defineExpose({
  getContent: () => editor?.getValue(),
  setContent: (content: string) => editor?.setValue(content),
  formatCode
})
</script>

<style scoped lang="scss">
.code-editor {
  display: flex;
  flex-direction: column;
  height: 100%;
  
  .editor-toolbar {
    display: flex;
    gap: 10px;
    padding: 10px;
    background: #f5f7fa;
    border-bottom: 1px solid #dcdfe6;
  }
  
  .editor-container {
    flex: 1;
    overflow: hidden;
  }
}
</style>
```

---

### 3. Markdown 编辑器（Vditor）

#### Markdown 编辑器组件

```vue
<!-- components/common/MarkdownEditor.vue -->

<template>
  <div ref="vditorContainer" class="markdown-editor"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import Vditor from 'vditor'
import 'vditor/dist/index.css'

interface Props {
  modelValue: string
  height?: string | number
  placeholder?: string
}

const props = withDefaults(defineProps<Props>(), {
  height: '100%',
  placeholder: '请输入 Markdown 内容...'
})

const emit = defineEmits(['update:modelValue'])

const vditorContainer = ref<HTMLElement>()
let vditor: Vditor | null = null

onMounted(() => {
  if (vditorContainer.value) {
    vditor = new Vditor(vditorContainer.value, {
      height: props.height,
      placeholder: props.placeholder,
      theme: 'dark',
      mode: 'ir',  // 即时渲染模式
      value: props.modelValue,
      
      toolbar: [
        'emoji',
        'headings',
        'bold',
        'italic',
        'strike',
        'link',
        '|',
        'list',
        'ordered-list',
        'check',
        'outdent',
        'indent',
        '|',
        'quote',
        'line',
        'code',
        'inline-code',
        '|',
        'upload',
        'table',
        '|',
        'undo',
        'redo',
        '|',
        'edit-mode',
        'fullscreen',
        {
          name: 'more',
          toolbar: [
            'both',
            'code-theme',
            'content-theme',
            'export',
            'outline',
            'preview',
            'devtools'
          ]
        }
      ],
      
      cache: {
        enable: false
      },
      
      after: () => {
        // 编辑器初始化完成
      },
      
      input: (value) => {
        emit('update:modelValue', value)
      }
    })
  }
})

watch(() => props.modelValue, (newValue) => {
  if (vditor && newValue !== vditor.getValue()) {
    vditor.setValue(newValue)
  }
})

onBeforeUnmount(() => {
  vditor?.destroy()
})

defineExpose({
  getValue: () => vditor?.getValue(),
  setValue: (value: string) => vditor?.setValue(value),
  getHTML: () => vditor?.getHTML()
})
</script>

<style scoped lang="scss">
.markdown-editor {
  width: 100%;
  height: 100%;
}
</style>
```

---

### 4. 实时日志展示（WebSocket）

#### 日志展示组件

```vue
<!-- components/common/LogViewer.vue -->

<template>
  <div class="log-viewer">
    <div class="log-toolbar">
      <el-button size="small" @click="clearLogs">
        <el-icon><Delete /></el-icon>
        清空日志
      </el-button>
      
      <el-button size="small" @click="exportLogs">
        <el-icon><Download /></el-icon>
        导出日志
      </el-button>
    </div>
    
    <div ref="logContainer" class="log-container">
      <div
        v-for="(log, index) in logs"
        :key="index"
        :class="['log-item', `log-${log.level}`]"
      >
        <span class="log-time">{{ formatTime(log.timestamp) }}</span>
        <span class="log-level">{{ log.level.toUpperCase() }}</span>
        <span class="log-message">{{ log.message }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { Delete, Download } from '@element-plus/icons-vue'
import dayjs from 'dayjs'

interface LogItem {
  timestamp: string
  level: 'info' | 'success' | 'warning' | 'error'
  message: string
}

const logs = ref<LogItem[]>([])
const logContainer = ref<HTMLElement>()
let ws: WebSocket | null = null

const addLog = (log: LogItem) => {
  logs.value.push(log)
  
  // 自动滚动到底部
  nextTick(() => {
    if (logContainer.value) {
      logContainer.value.scrollTop = logContainer.value.scrollHeight
    }
  })
}

const clearLogs = () => {
  logs.value = []
}

const exportLogs = () => {
  const content = logs.value
    .map(log => `[${formatTime(log.timestamp)}] [${log.level.toUpperCase()}] ${log.message}`)
    .join('\n')
  
  const blob = new Blob([content], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `logs_${dayjs().format('YYYYMMDD_HHmmss')}.txt`
  a.click()
  URL.revokeObjectURL(url)
}

const formatTime = (timestamp: string) => {
  return dayjs(timestamp).format('HH:mm:ss')
}

// WebSocket 连接（实时接收日志）
onMounted(() => {
  ws = new WebSocket('ws://localhost:8000/api/v1/logs/stream')
  
  ws.onmessage = (event) => {
    const log: LogItem = JSON.parse(event.data)
    addLog(log)
  }
  
  ws.onerror = (error) => {
    console.error('WebSocket error:', error)
  }
})

onBeforeUnmount(() => {
  ws?.close()
})

defineExpose({
  addLog,
  clearLogs
})
</script>

<style scoped lang="scss">
.log-viewer {
  display: flex;
  flex-direction: column;
  height: 100%;
  
  .log-toolbar {
    display: flex;
    gap: 10px;
    padding: 10px;
    background: #f5f7fa;
    border-bottom: 1px solid #dcdfe6;
  }
  
  .log-container {
    flex: 1;
    overflow-y: auto;
    padding: 10px;
    background: #1e1e1e;
    font-family: 'Consolas', 'Monaco', monospace;
    font-size: 13px;
    line-height: 1.6;
    
    .log-item {
      margin: 4px 0;
      
      .log-time {
        color: #888;
        margin-right: 10px;
      }
      
      .log-level {
        font-weight: bold;
        margin-right: 10px;
      }
      
      .log-message {
        color: #d4d4d4;
      }
      
      &.log-info .log-level {
        color: #3794ff;
      }
      
      &.log-success .log-level {
        color: #4ec9b0;
      }
      
      &.log-warning .log-level {
        color: #cca700;
      }
      
      &.log-error .log-level {
        color: #f14c4c;
      }
    }
  }
}
</style>
```

---

## 五、性能优化方案

### 1. 代码分割（Code Splitting）

```typescript
// router/index.ts

import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: () => import('@/views/dashboard/DashboardView.vue')
    },
    {
      path: '/models',
      component: () => import('@/views/models/ModelsView.vue')
    },
    {
      path: '/flows',
      component: () => import('@/views/flows/FlowEditor.vue'),
      // 流程编排页面单独打包（因为包含 Vue Flow）
      name: 'FlowEditor'
    }
  ]
})

export default router
```

### 2. 组件懒加载

```vue
<template>
  <div>
    <!-- 代码编辑器懒加载（减少首屏加载时间） -->
    <Suspense>
      <template #default>
        <CodeEditor v-model="code" language="python" />
      </template>
      <template #fallback>
        <div>编辑器加载中...</div>
      </template>
    </Suspense>
  </div>
</template>

<script setup lang="ts">
import { defineAsyncComponent } from 'vue'

const CodeEditor = defineAsyncComponent(() =>
  import('@/components/common/CodeEditor.vue')
)

const code = ref('')
</script>
```

### 3. 虚拟滚动（大量数据）

```vue
<!-- 使用 Element Plus 的虚拟滚动表格 -->
<template>
  <el-table-v2
    :columns="columns"
    :data="data"
    :width="700"
    :height="400"
    :row-height="50"
    fixed
  />
</template>
```

### 4. 图片懒加载

```vue
<template>
  <img v-lazy="imageUrl" alt="图片" />
</template>

<script setup lang="ts">
// 使用 vue3-lazy 插件
import { useLazyload } from 'vue3-lazy'

const { vLazy } = useLazyload()
</script>
```

---

## 六、开发规范

### 1. 命名规范

- **文件命名**：kebab-case（如 `code-editor.vue`）
- **组件命名**：PascalCase（如 `CodeEditor`）
- **变量命名**：camelCase（如 `userName`）
- **常量命名**：UPPER_SNAKE_CASE（如 `API_BASE_URL`）
- **类型命名**：PascalCase（如 `UserType`）

### 2. 组件规范

```vue
<template>
  <!-- 模板内容 -->
</template>

<script setup lang="ts">
// 1. 导入
import { ref, onMounted } from 'vue'
import type { PropType } from 'vue'

// 2. Props 定义
interface Props {
  title: string
  count?: number
}

const props = withDefaults(defineProps<Props>(), {
  count: 0
})

// 3. Emits 定义
const emit = defineEmits<{
  (e: 'update', value: number): void
  (e: 'delete', id: string): void
}>()

// 4. 响应式数据
const localCount = ref(props.count)

// 5. 计算属性
const doubleCount = computed(() => localCount.value * 2)

// 6. 方法
const increment = () => {
  localCount.value++
  emit('update', localCount.value)
}

// 7. 生命周期
onMounted(() => {
  console.log('组件已挂载')
})
</script>

<style scoped lang="scss">
/* 样式内容 */
</style>
```

### 3. Git 提交规范

```
feat: 新功能
fix: 修复 bug
docs: 文档更新
style: 代码格式调整（不影响功能）
refactor: 重构代码
perf: 性能优化
test: 测试相关
chore: 构建/工具相关

示例：
feat: 添加流程编排画布组件
fix: 修复模型调用失败的问题
docs: 更新 README 文档
```

---

## 七、开发排期建议

### 前端 P0 功能（4-6 周）

**第 1-2 周：基础架构**
- 项目初始化（Vue 3 + Vite + TypeScript + Element Plus）
- 路由配置、状态管理（Pinia）
- 布局组件（Header/Sidebar/MainLayout）
- 登录页面、首页

**第 3-4 周：核心功能**
- 模型管理页面（列表/新增/编辑/测试）
- 智能体管理页面（列表/新增/编辑/技能安装）
- 技能管理页面（列表/新增/编辑）
- 流程编排画布（Vue Flow 集成）

**第 5-6 周：完善与测试**
- 项目执行页面（创建/执行/日志展示）
- 文件管理页面（文件树/在线编辑/下载）
- 系统设置页面
- 接口联调、功能测试

---

## 八、第三方库文档链接

- **Vue 3**：https://cn.vuejs.org/
- **Element Plus**：https://element-plus.org/zh-CN/
- **Vue Flow**：https://vueflow.dev/
- **Monaco Editor**：https://microsoft.github.io/monaco-editor/
- **Vditor**：https://b3log.org/vditor/
- **Pinia**：https://pinia.vuejs.org/zh/
- **Axios**：https://axios-http.com/
- **Day.js**：https://day.js.org/

---

**文档状态**：待小崔确认  
**下一步**：确认后启动前端开发
