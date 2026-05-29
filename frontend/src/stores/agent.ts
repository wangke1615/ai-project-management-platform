import { defineStore } from "pinia";
import { ref } from "vue";
import type { Agent } from "@/types";
import * as api from "@/api/agent";

export const useAgentStore = defineStore("agent", () => {
  const agents = ref<Agent[]>([]);
  const loading = ref(false);

  async function fetchAgents() {
    loading.value = true;
    try {
      const res: any = await api.getAgents();
      agents.value = res.data;
    } finally {
      loading.value = false;
    }
  }

  async function createAgent(data: any) { await api.createAgent(data); await fetchAgents(); }
  async function updateAgent(id: number, data: any) { await api.updateAgent(id, data); await fetchAgents(); }
  async function deleteAgent(id: number) { await api.deleteAgent(id); await fetchAgents(); }

  return { agents, loading, fetchAgents, createAgent, updateAgent, deleteAgent };
});
