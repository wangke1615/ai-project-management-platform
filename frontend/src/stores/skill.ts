import { defineStore } from "pinia";
import { ref } from "vue";
import type { Skill } from "@/types";
import * as api from "@/api/skill";

export const useSkillStore = defineStore("skill", () => {
  const skills = ref<Skill[]>([]);
  const loading = ref(false);

  async function fetchSkills() {
    loading.value = true;
    try {
      const res: any = await api.getSkills();
      skills.value = res.data;
    } finally { loading.value = false; }
  }

  async function createSkill(data: any) { await api.createSkill(data); await fetchSkills(); }
  async function updateSkill(id: number, data: any) { await api.updateSkill(id, data); await fetchSkills(); }
  async function deleteSkill(id: number) { await api.deleteSkill(id); await fetchSkills(); }

  return { skills, loading, fetchSkills, createSkill, updateSkill, deleteSkill };
});
