import { defineStore } from "pinia";
import { ref } from "vue";
import type { Project } from "@/types";
import * as api from "@/api/project";

export const useProjectStore = defineStore("project", () => {
  const projects = ref<Project[]>([]);
  const currentProject = ref<Project | null>(null);
  const loading = ref(false);

  async function fetchProjects() {
    loading.value = true;
    try {
      const res: any = await api.getProjects();
      projects.value = res.data;
    } finally { loading.value = false; }
  }

  async function fetchProject(id: number) {
    const res: any = await api.getProject(id);
    currentProject.value = res.data;
    return res.data;
  }

  async function createProject(data: any) { await api.createProject(data); await fetchProjects(); }
  async function updateProject(id: number, data: any) { await api.updateProject(id, data); await fetchProjects(); }
  async function deleteProject(id: number) { await api.deleteProject(id); await fetchProjects(); }
  async function startProject(id: number) { await api.startProject(id); await fetchProjects(); }
  async function pauseProject(id: number) { await api.pauseProject(id); await fetchProjects(); }

  return { projects, currentProject, loading, fetchProjects, fetchProject, createProject, updateProject, deleteProject, startProject, pauseProject };
});
