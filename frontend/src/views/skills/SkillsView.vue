<template>
  <div>
    <div class="toolbar">
      <el-button type="primary" @click="showCreate = true"><el-icon><Plus /></el-icon> 创建技能</el-button>
    </div>
    <el-table :data="skillStore.skills" stripe v-loading="skillStore.loading">
      <el-table-column prop="name" label="技能名称" />
      <el-table-column prop="category" label="分类" width="120" />
      <el-table-column prop="version" label="版本" width="100" />
      <el-table-column label="内置" width="80">
        <template #default="{ row }">
          <el-tag v-if="row.isBuiltin" type="warning">内置</el-tag>
          <span v-else>-</span>
        </template>
      </el-table-column>
      <el-table-column label="状态" width="80">
        <template #default="{ row }">
          <el-tag :type="row.isEnabled ? 'success' : 'info'">{{ row.isEnabled ? "启用" : "禁用" }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="150">
        <template #default="{ row }">
          <el-button size="small" type="primary" @click="editSkill(row)">编辑</el-button>
          <el-button size="small" type="danger" @click="skillStore.deleteSkill(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-dialog v-model="showCreate" :title="editingId ? '编辑技能' : '创建技能'" width="600px">
      <el-form :model="form" label-width="120px">
        <el-form-item label="技能名称"><el-input v-model="form.name" /></el-form-item>
        <el-form-item label="分类"><el-input v-model="form.category" /></el-form-item>
        <el-form-item label="描述"><el-input v-model="form.description" type="textarea" :rows="2" /></el-form-item>
        <el-form-item label="系统提示词"><el-input v-model="form.systemPrompt" type="textarea" :rows="4" /></el-form-item>
        <el-form-item label="超时(秒)"><el-input-number v-model="form.timeout" :min="1" /></el-form-item>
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
import { useSkillStore } from "@/stores/skill";
import { ElMessage } from "element-plus";

const skillStore = useSkillStore();
const showCreate = ref(false);
const editingId = ref<number | null>(null);
const form = reactive<any>({ name: "", category: "", description: "", systemPrompt: "", timeout: 30 });

onMounted(() => skillStore.fetchSkills());

function editSkill(row: any) {
  editingId.value = row.id;
  Object.assign(form, row);
  showCreate.value = true;
}

async function handleSave() {
  try {
    if (editingId.value) await skillStore.updateSkill(editingId.value, form);
    else await skillStore.createSkill(form);
    showCreate.value = false;
    ElMessage.success("保存成功");
  } catch { ElMessage.error("保存失败"); }
}
</script>

<style scoped>.toolbar { margin-bottom: 16px; }</style>
