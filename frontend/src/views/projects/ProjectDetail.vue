<template>
  <div>
    <el-page-header @back="$router.back()" :title="'返回'" style="margin-bottom: 20px">
      <template #content>{{ project?.name }}</template>
    </el-page-header>

    <el-row :gutter="20">
      <el-col :span="16">
        <el-card>
          <template #header>执行步骤</template>
          <el-timeline>
            <el-timeline-item v-for="step in project?.steps" :key="step.id"
              :type="step.status === 'completed' ? 'success' : step.status === 'failed' ? 'danger' : step.status === 'running' ? 'warning' : ''"
              :timestamp="step.completedAt || ''">
              <strong>{{ step.stepName }}</strong>
              <el-tag size="small" style="margin-left: 8px">{{ step.status }}</el-tag>
              <div v-if="step.output" style="margin-top: 8px; color: #666">{{ step.output }}</div>
              <div v-if="step.error" style="margin-top: 8px; color: red">{{ step.error }}</div>
            </el-timeline-item>
          </el-timeline>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card>
          <template #header>项目文件</template>
          <el-tree :data="fileTree" :props="{ label: 'label', children: 'children' }" />
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { useRoute } from "vue-router";
import { useProjectStore } from "@/stores/project";

const route = useRoute();
const projectStore = useProjectStore();

const project = computed(() => projectStore.currentProject);
const fileTree = ref([{ label: "暂无文件", children: [] }]);

onMounted(async () => {
  const id = Number(route.params.id);
  await projectStore.fetchProject(id);
  // TODO: load actual files
});
</script>
