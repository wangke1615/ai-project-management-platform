export interface Model {
  id: number;
  name: string;
  modelIdentifier: string;
  provider: string;
  usageTags: string[];
  description?: string;
  baseUrl?: string;
  timeout: number;
  maxRetries: number;
  temperature: number;
  topP: number;
  maxTokens: number;
  isEnabled: boolean;
  isDefault: boolean;
  testStatus?: string;
  todayCalls: number;
  totalCalls: number;
  createdAt: string;
}

export interface Agent {
  id: number;
  name: string;
  category: string;
  description?: string;
  modelId: number;
  model?: Model;
  systemPrompt: string;
  contextInherit: boolean;
  maxContextLength: number;
  outputFormat: string;
  isEnabled: boolean;
  isTemplate: boolean;
  agentSkills?: AgentSkill[];
  createdAt: string;
}

export interface AgentSkill {
  id: number;
  agentId: number;
  skillId: number;
  skill?: Skill;
  executionOrder: number;
  isEnabled: boolean;
}

export interface Skill {
  id: number;
  name: string;
  category: string;
  description?: string;
  version: string;
  systemPrompt: string;
  outputFormat: string;
  temperature?: number;
  maxTokens?: number;
  timeout: number;
  maxRetries: number;
  isEnabled: boolean;
  isBuiltin: boolean;
  createdAt: string;
}

export interface Flow {
  id: number;
  name: string;
  description?: string;
  isTemplate: boolean;
  isEnabled: boolean;
  nodes?: FlowNode[];
  edges?: FlowEdge[];
  createdAt: string;
}

export interface FlowNode {
  id: number;
  flowId: number;
  nodeId: string;
  nodeType: string;
  config?: string;
  positionX: number;
  positionY: number;
  isEnabled: boolean;
}

export interface FlowEdge {
  id: number;
  flowId: number;
  edgeId: string;
  sourceNodeId: string;
  targetNodeId: string;
  condition?: string;
}

export interface Project {
  id: number;
  name: string;
  description?: string;
  flowId?: number;
  status: string;
  currentStepId?: number;
  totalSteps: number;
  completedSteps: number;
  steps?: ProjectStep[];
  files?: ProjectFile[];
  createdAt: string;
}

export interface ProjectStep {
  id: number;
  projectId: number;
  nodeId?: string;
  stepName: string;
  stepType: string;
  status: string;
  input?: string;
  output?: string;
  error?: string;
  startedAt?: string;
  completedAt?: string;
}

export interface ProjectFile {
  id: number;
  projectId: number;
  filePath: string;
  fileName: string;
  content?: string;
  fileType: string;
  fileSize: number;
  createdAt: string;
}

export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
  timestamp: string;
}
