<template>
  <div>
    <div class="toolbar">
      <el-button type="primary" @click="showCreate = true"><el-icon><Plus /></el-icon> 创建智能体</el-button>
    </div>
    <el-table :data="agentStore.agents" stripe v-loading="agentStore.loading">
      <el-table-column prop="name" label="名称" />
      <el-table-column prop="category" label="分类" width="120" />
      <el-table-column label="绑定模型" width="150">
        <template #default="{ row }">{{ row.model?.name || "-" }}</template>
      </el-table-column>
      <el-table-column label="状态" width="80">
        <template #default="{ row }">
          <el-tag :type="row.isEnabled ? 'success' : 'info'">{{ row.isEnabled ? "启用" : "禁用" }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createdAt" label="创建时间" width="180" />
      <el-table-column label="操作" width="150">
        <template #default="{ row }">
          <el-button size="small" type="primary" @click="editAgent(row)">编辑</el-button>
          <el-button size="small" type="danger" @click="agentStore.deleteAgent(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-dialog v-model="showCreate" :title="editingId ? '编辑智能体' : '创建智能体'" width="600px">
      <el-form :model="form" label-width="120px">
        <el-form-item label="名称"><el-input v-model="form.name" /></el-form-item>
        <el-form-item label="分类"><el-input v-model="form.category" /></el-form-item>
        <el-form-item label="描述"><el-input v-model="form.description" type="textarea" :rows="2" /></el-form-item>
        <el-form-item label="绑定模型ID"><el-input-number v-model="form.modelId" :min="1" /></el-form-item>
        <el-form-item label="系统提示词"><el-input v-model="form.systemPrompt" type="textarea" :rows="4" /></el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showCreate = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from "vue";
import { useAgentStore } from "@/stores/agent";
import { ElMessage } from "element-plus";

const agentStore = useAgentStore();
const showCreate = ref(false);
const editingId = ref<number | null>(null);
const form = reactive<any>({ name: "", category: "", description: "", modelId: 1, systemPrompt: "" });

onMounted(() => agentStore.fetchAgents());

function editAgent(row: any) {
  editingId.value = row.id;
  Object.assign(form, row, { modelId: row.modelId });
  showCreate.value = true;
}

async function handleSave() {
  try {
    if (editingId.value) await agentStore.updateAgent(editingId.value, form);
    else await agentStore.createAgent(form);
    showCreate.value = false;
    ElMessage.success("保存成功");
  } catch { ElMessage.error("保存失败"); }
}
</script>

<style scoped>.toolbar { margin-bottom: 16px; }</style>
