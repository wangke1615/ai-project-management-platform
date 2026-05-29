<template>
  <el-container class="main-layout">
    <el-aside width="220px" class="sidebar">
      <div class="logo">
        <el-icon size="24"><Cpu /></el-icon>
        <span class="logo-text">AI项目开发平台</span>
      </div>
      <el-menu :default-active="activeMenu" router background-color="#1d1e2c" text-color="#bfc0c8" active-text-color="#409EFF">
        <el-menu-item index="/dashboard">
          <el-icon><HomeFilled /></el-icon>
          <span>首页</span>
        </el-menu-item>
        <el-menu-item index="/models">
          <el-icon><Operation /></el-icon>
          <span>大模型管理</span>
        </el-menu-item>
        <el-menu-item index="/agents">
          <el-icon><Avatar /></el-icon>
          <span>智能体管理</span>
        </el-menu-item>
        <el-menu-item index="/skills">
          <el-icon><Tools /></el-icon>
          <span>技能管理</span>
        </el-menu-item>
        <el-menu-item index="/flows">
          <el-icon><Connection /></el-icon>
          <span>流程编排</span>
        </el-menu-item>
        <el-menu-item index="/projects">
          <el-icon><Files /></el-icon>
          <span>项目管理</span>
        </el-menu-item>
        <el-menu-item index="/settings">
          <el-icon><Setting /></el-icon>
          <span>系统设置</span>
        </el-menu-item>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header class="header">
        <div class="header-left">
          <span class="page-title">{{ pageTitle }}</span>
        </div>
        <div class="header-right">
          <el-dropdown>
            <span class="user-info">
              <el-icon><User /></el-icon>
              <span>管理员</span>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="$router.push('/settings')">设置</el-dropdown-item>
                <el-dropdown-item divided @click="handleLogout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>
      <el-main class="main-content">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const activeMenu = computed(() => route.path);
const pageTitle = computed(() => route.meta.title as string || "");

function handleLogout() {
  localStorage.removeItem("token");
  router.push("/login");
}
</script>

<style scoped lang="scss">
.main-layout {
  height: 100vh;
}
.sidebar {
  background-color: #1d1e2c;
  overflow-x: hidden;
}
.logo {
  display: flex;
  align-items: center;
  padding: 16px;
  color: #fff;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}
.logo-text {
  margin-left: 10px;
  font-size: 16px;
  font-weight: bold;
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  border-bottom: 1px solid #e8e8e8;
}
.page-title {
  font-size: 18px;
  font-weight: 600;
}
.user-info {
  display: flex;
  align-items: center;
  cursor: pointer;
  gap: 6px;
}
.main-content {
  background: #f5f5f5;
  overflow-y: auto;
}
</style>
