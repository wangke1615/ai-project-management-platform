<template>
  <div class="models-view">
    <div class="toolbar">
      <el-button type="primary" @click="showCreate = true">
        <el-icon><Plus /></el-icon> 添加模型
      </el-button>
    </div>

    <el-table :data="modelStore.models" stripe v-loading="modelStore.loading">
      <el-table-column prop="name" label="模型名称" />
      <el-table-column prop="provider" label="来源" width="120" />
      <el-table-column prop="modelIdentifier" label="模型标识" />
      <el-table-column label="状态" width="80">
        <template #default="{ row }">
          <el-switch v-model="row.isEnabled" @change="modelStore.toggleModel(row.id)" />
        </template>
      </el-table-column>
      <el-table-column prop="testStatus" label="测试状态" width="100" />
      <el-table-column prop="totalCalls" label="调用次数" width="100" />
      <el-table-column prop="createdAt" label="创建时间" width="180" />
      <el-table-column label="操作" width="200">
        <template #default="{ row }">
          <el-button size="small" @click="testModel(row.id)">测试</el-button>
          <el-button size="small" type="primary" @click="editModel(row)">编辑</el-button>
          <el-button size="small" type="danger" @click="modelStore.deleteModel(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- Create/Edit Dialog -->
    <el-dialog v-model="showCreate" :title="editingId ? '编辑模型' : '添加模型'" width="600px">
      <el-form :model="form" label-width="120px">
        <el-form-item label="模型名称"><el-input v-model="form.name" /></el-form-item>
        <el-form-item label="模型标识"><el-input v-model="form.modelIdentifier" placeholder="如 gpt-4o" /></el-form-item>
        <el-form-item label="模型厂商">
          <el-select v-model="form.provider">
            <el-option label="OpenAI" value="openai" />
            <el-option label="阿里云" value="dashscope" />
            <el-option label="字节跳动" value="ark" />
            <el-option label="本地Ollama" value="ollama" />
            <el-option label="自定义" value="custom" />
          </el-select>
        </el-form-item>
        <el-form-item label="API Key"><el-input v-model="form.apiKey" type="password" show-password /></el-form-item>
        <el-form-item label="Base URL"><el-input v-model="form.baseUrl" placeholder="如 https://api.openai.com/v1" /></el-form-item>
        <el-form-item label="用途标签">
          <el-checkbox-group v-model="form.usageTags">
            <el-checkbox value="代码生成">代码生成</el-checkbox>
            <el-checkbox value="通用对话">通用对话</el-checkbox>
            <el-checkbox value="文档生成">文档生成</el-checkbox>
            <el-checkbox value="架构设计">架构设计</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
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
import { useModelStore } from "@/stores/model";
import { ElMessage } from "element-plus";

const modelStore = useModelStore();
const showCreate = ref(false);
const editingId = ref<number | null>(null);
const form = reactive<any>({ name: "", modelIdentifier: "", provider: "openai", apiKey: "", baseUrl: "", usageTags: [] });

onMounted(() => modelStore.fetchModels());

function editModel(row: any) {
  editingId.value = row.id;
  Object.assign(form, row);
  showCreate.value = true;
}

async function handleSave() {
  try {
    if (editingId.value) {
      await modelStore.updateModel(editingId.value, form);
    } else {
      await modelStore.createModel(form);
    }
    showCreate.value = false;
    ElMessage.success("保存成功");
  } catch (e: any) {
    ElMessage.error("保存失败");
  }
}

async function testModel(id: number) {
  const res = await modelStore.testModel({ modelId: id });
  ElMessage.info(res.message);
}
</script>

<style scoped>
.toolbar { margin-bottom: 16px; }
</style>
