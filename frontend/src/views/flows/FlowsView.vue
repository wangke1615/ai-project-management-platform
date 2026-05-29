<template>
  <div>
    <div class="toolbar">
      <el-button type="primary" @click="showCreate = true"><el-icon><Plus /></el-icon> 创建流程</el-button>
    </div>
    <el-table :data="flowStore.flows" stripe v-loading="flowStore.loading">
      <el-table-column prop="name" label="流程名称" />
      <el-table-column prop="description" label="描述" show-overflow-tooltip />
      <el-table-column label="模板" width="80">
        <template #default="{ row }">
          <el-tag v-if="row.isTemplate" type="warning">模板</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="状态" width="80">
        <template #default="{ row }">
          <el-tag :type="row.isEnabled ? 'success' : 'info'">{{ row.isEnabled ? "启用" : "禁用" }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="250">
        <template #default="{ row }">
          <el-button size="small" @click="openEditor(row)">编排</el-button>
          <el-button size="small" type="primary" @click="editFlow(row)">编辑</el-button>
          <el-button size="small" type="danger" @click="flowStore.deleteFlow(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="showCreate" :title="editingId ? '编辑流程' : '创建流程'" width="500px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="流程名称"><el-input v-model="form.name" /></el-form-item>
        <el-form-item label="描述"><el-input v-model="form.description" type="textarea" /></el-form-item>
        <el-form-item label="设为模板"><el-switch v-model="form.isTemplate" /></el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showCreate = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="showEditor" title="流程编排" width="90%" top="5vh">
      <div class="flow-editor">
        <div class="node-panel">
          <h4>节点面板</h4>
          <div class="node-item" draggable="true" @dragstart="dragNodeType = 'start'">开始节点</div>
          <div class="node-item" draggable="true" @dragstart="dragNodeType = 'agent'">智能体节点</div>
          <div class="node-item" draggable="true" @dragstart="dragNodeType = 'review'">审核节点</div>
          <div class="node-item" draggable="true" @dragstart="dragNodeType = 'end'">结束节点</div>
        </div>
        <div class="canvas-area">
          <p style="color: #999; text-align: center; padding: 40px">
            Vue Flow 画布区域（拖拽节点到此处编排流程）
          </p>
          <pre v-if="currentFlow">{{ JSON.stringify(currentFlow.nodes, null, 2) }}</pre>
        </div>
      </div>
      <template #footer>
        <el-button @click="showEditor = false">关闭</el-button>
        <el-button type="primary" @click="saveFlow">保存流程</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from "vue";
import { useFlowStore } from "@/stores/flow";
import { ElMessage } from "element-plus";

const flowStore = useFlowStore();
const showCreate = ref(false);
const showEditor = ref(false);
const editingId = ref<number | null>(null);
const dragNodeType = ref("");
const currentFlow = ref<any>(null);
const form = reactive<any>({ name: "", description: "", isTemplate: false });

onMounted(() => flowStore.fetchFlows());

function openEditor(flow: any) {
  currentFlow.value = flow;
  showEditor.value = true;
}

function editFlow(row: any) {
  editingId.value = row.id;
  Object.assign(form, row);
  showCreate.value = true;
}

async function handleSave() {
  try {
    if (editingId.value) await flowStore.updateFlow(editingId.value, form);
    else await flowStore.createFlow(form);
    showCreate.value = false;
    ElMessage.success("保存成功");
  } catch { ElMessage.error("保存失败"); }
}

async function saveFlow() {
  if (!currentFlow.value) return;
  await flowStore.updateFlow(currentFlow.value.id, { nodes: currentFlow.value.nodes, edges: currentFlow.value.edges });
  showEditor.value = false;
  ElMessage.success("流程已保存");
}
</script>

<style scoped lang="scss">
.toolbar { margin-bottom: 16px; }
.flow-editor { display: flex; height: 600px; gap: 16px; }
.node-panel {
  width: 180px;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  padding: 12px;
  h4 { margin: 0 0 12px; }
}
.node-item {
  padding: 8px 12px;
  background: #ecf5ff;
  border: 1px solid #b3d8ff;
  border-radius: 4px;
  margin-bottom: 8px;
  cursor: grab;
}
.canvas-area {
  flex: 1;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  background: #fafafa;
  overflow: auto;
}
</style>
