<template>
  <div class="dashboard">
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="stat-card">
            <el-icon size="36" color="#409EFF"><Operation /></el-icon>
            <div class="stat-info">
              <div class="stat-number">{{ models?.length || 0 }}</div>
              <div class="stat-label">已配置模型</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="stat-card">
            <el-icon size="36" color="#67C23A"><Avatar /></el-icon>
            <div class="stat-info">
              <div class="stat-number">{{ agents?.length || 0 }}</div>
              <div class="stat-label">智能体数量</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="stat-card">
            <el-icon size="36" color="#E6A23C"><Connection /></el-icon>
            <div class="stat-info">
              <div class="stat-number">{{ flows?.length || 0 }}</div>
              <div class="stat-label">流程模板</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="stat-card">
            <el-icon size="36" color="#F56C6C"><Files /></el-icon>
            <div class="stat-info">
              <div class="stat-number">{{ projects?.length || 0 }}</div>
              <div class="stat-label">项目总数</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px">
      <el-col :span="16">
        <el-card>
          <template #header>最近项目</template>
          <el-table :data="projects?.slice(0, 5) || []" stripe>
            <el-table-column prop="name" label="项目名称" />
            <el-table-column prop="status" label="状态" width="100">
              <template #default="{ row }">
                <el-tag :type="statusType(row.status)">{{ row.status }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="createdAt" label="创建时间" width="180" />
          </el-table>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card>
          <template #header>快速操作</template>
          <div class="quick-actions">
            <el-button type="primary" style="width: 100%; margin-bottom: 10px" @click="$router.push('/models')">
              <el-icon><Plus /></el-icon> 添加模型
            </el-button>
            <el-button type="success" style="width: 100%; margin-bottom: 10px" @click="$router.push('/agents')">
              <el-icon><Plus /></el-icon> 创建智能体
            </el-button>
            <el-button type="warning" style="width: 100%; margin-bottom: 10px" @click="$router.push('/flows')">
              <el-icon><Plus /></el-icon> 编排流程
            </el-button>
            <el-button type="info" style="width: 100%" @click="$router.push('/projects')">
              <el-icon><VideoPlay /></el-icon> 启动项目
            </el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useModelStore } from "@/stores/model";
import { useAgentStore } from "@/stores/agent";
import { useFlowStore } from "@/stores/flow";
import { useProjectStore } from "@/stores/project";

const modelStore = useModelStore();
const agentStore = useAgentStore();
const flowStore = useFlowStore();
const projectStore = useProjectStore();

onMounted(() => {
  modelStore.fetchModels();
  agentStore.fetchAgents();
  flowStore.fetchFlows();
  projectStore.fetchProjects();
});

function statusType(status: string) {
  const map: Record<string, string> = { pending: "", running: "warning", completed: "success", failed: "danger", paused: "info" };
  return map[status] || "";
}
</script>

<style scoped lang="scss">
.stat-card {
  display: flex;
  align-items: center;
  gap: 16px;
}
.stat-number {
  font-size: 28px;
  font-weight: bold;
}
.stat-label {
  color: #999;
  font-size: 14px;
}
.quick-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
