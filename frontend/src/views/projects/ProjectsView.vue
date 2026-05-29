<template>
  <div>
    <div class="toolbar">
      <el-button type="primary" @click="showCreate = true"><el-icon><Plus /></el-icon> 创建项目</el-button>
    </div>
    <el-table :data="projectStore.projects" stripe v-loading="projectStore.loading">
      <el-table-column prop="name" label="项目名称" />
      <el-table-column prop="description" label="描述" show-overflow-tooltip />
      <el-table-column label="进度" width="200">
        <template #default="{ row }">
          <el-progress :percentage="progress(row)" :status="progressStatus(row)" />
        </template>
      </el-table-column>
      <el-table-column label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="statusType(row.status)">{{ row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createdAt" label="创建时间" width="180" />
      <el-table-column label="操作" width="300">
        <template #default="{ row }">
          <el-button size="small" @click="$router.push(`/projects/${row.id}`)">详情</el-button>
          <el-button v-if="row.status === 'pending'" size="small" type="success" @click="projectStore.startProject(row.id)">启动</el-button>
          <el-button v-if="row.status === 'running'" size="small" type="warning" @click="projectStore.pauseProject(row.id)">暂停</el-button>
          <el-button size="small" type="danger" @click="projectStore.deleteProject(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="showCreate" title="创建项目" width="500px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="项目名称"><el-input v-model="form.name" /></el-form-item>
        <el-form-item label="描述"><el-input v-model="form.description" type="textarea" /></el-form-item>
        <el-form-item label="流程模板"><el-input-number v-model="form.flowId" :min="1" /></el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showCreate = false">取消</el-button>
        <el-button type="primary" @click="handleCreate">创建</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from "vue";
import { useProjectStore } from "@/stores/project";
import { ElMessage } from "element-plus";

const projectStore = useProjectStore();
const showCreate = ref(false);
const form = reactive<any>({ name: "", description: "", flowId: null });

onMounted(() => projectStore.fetchProjects());

function progress(row: any) {
  return row.totalSteps > 0 ? Math.round((row.completedSteps / row.totalSteps) * 100) : 0;
}

function progressStatus(row: any) {
  return row.status === "completed" ? "success" : row.status === "failed" ? "exception" : undefined;
}

function statusType(s: string) {
  const map: Record<string, string> = { pending: "", running: "warning", completed: "success", failed: "danger", paused: "info" };
  return map[s] || "";
}

async function handleCreate() {
  try {
    await projectStore.createProject(form);
    showCreate.value = false;
    ElMessage.success("项目已创建");
  } catch { ElMessage.error("创建失败"); }
}
</script>

<style scoped>.toolbar { margin-bottom: 16px; }</style>
