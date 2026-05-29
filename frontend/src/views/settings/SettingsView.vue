<template>
  <div>
    <el-tabs>
      <el-tab-pane label="基础设置">
        <el-form label-width="120px" style="max-width: 600px">
          <el-form-item label="JWT密钥"><el-input v-model="settings.jwtSecret" placeholder="JWT_SECRET" /></el-form-item>
          <el-form-item label="数据库路径"><el-input v-model="settings.dbPath" placeholder="data/pms.db" /></el-form-item>
          <el-form-item label="后端端口"><el-input-number v-model="settings.port" :min="1000" :max="65535" /></el-form-item>
          <el-form-item>
            <el-button type="primary" @click="saveSettings">保存设置</el-button>
          </el-form-item>
        </el-form>
      </el-tab-pane>
      <el-tab-pane label="关于">
        <el-descriptions :column="1" border>
          <el-descriptions-item label="系统版本">v1.0.0</el-descriptions-item>
          <el-descriptions-item label="后端框架">NestJS 10 + TypeScript</el-descriptions-item>
          <el-descriptions-item label="前端框架">Vue 3 + Element Plus</el-descriptions-item>
          <el-descriptions-item label="数据库">SQLite + TypeORM</el-descriptions-item>
          <el-descriptions-item label="团队">小文(产品) / 小武(后端) / 小崔(前端) / 王小二(项目经理)</el-descriptions-item>
        </el-descriptions>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import { ElMessage } from "element-plus";

const settings = reactive({ jwtSecret: "", dbPath: "data/pms.db", port: 3000 });

function saveSettings() {
  ElMessage.success("设置已保存（待实现）");
}
</script>
