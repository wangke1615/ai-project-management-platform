import { createRouter, createWebHistory } from "vue-router";
import MainLayout from "@/components/layout/MainLayout.vue";

const routes = [
  {
    path: "/login",
    name: "Login",
    component: () => import("@/views/login/LoginView.vue"),
  },
  {
    path: "/",
    component: MainLayout,
    redirect: "/dashboard",
    children: [
      {
        path: "dashboard",
        name: "Dashboard",
        component: () => import("@/views/dashboard/DashboardView.vue"),
        meta: { title: "首页" },
      },
      {
        path: "models",
        name: "Models",
        component: () => import("@/views/models/ModelsView.vue"),
        meta: { title: "大模型管理" },
      },
      {
        path: "agents",
        name: "Agents",
        component: () => import("@/views/agents/AgentsView.vue"),
        meta: { title: "智能体管理" },
      },
      {
        path: "skills",
        name: "Skills",
        component: () => import("@/views/skills/SkillsView.vue"),
        meta: { title: "技能管理" },
      },
      {
        path: "flows",
        name: "Flows",
        component: () => import("@/views/flows/FlowsView.vue"),
        meta: { title: "流程编排" },
      },
      {
        path: "projects",
        name: "Projects",
        component: () => import("@/views/projects/ProjectsView.vue"),
        meta: { title: "项目管理" },
      },
      {
        path: "projects/:id",
        name: "ProjectDetail",
        component: () => import("@/views/projects/ProjectDetail.vue"),
        meta: { title: "项目详情" },
      },
      {
        path: "settings",
        name: "Settings",
        component: () => import("@/views/settings/SettingsView.vue"),
        meta: { title: "系统设置" },
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Navigation guard
router.beforeEach((to, _from, next) => {
  document.title = `${to.meta.title || "AI项目开发平台"}`;
  const token = localStorage.getItem("token");
  if (to.path !== "/login" && !token) {
    next("/login");
  } else {
    next();
  }
});

export default router;
