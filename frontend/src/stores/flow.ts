import { defineStore } from "pinia";
import { ref } from "vue";
import type { Flow } from "@/types";
import * as api from "@/api/flow";

export const useFlowStore = defineStore("flow", () => {
  const flows = ref<Flow[]>([]);
  const loading = ref(false);

  async function fetchFlows() {
    loading.value = true;
    try {
      const res: any = await api.getFlows();
      flows.value = res.data;
    } finally { loading.value = false; }
  }

  async function createFlow(data: any) { await api.createFlow(data); await fetchFlows(); }
  async function updateFlow(id: number, data: any) { await api.updateFlow(id, data); await fetchFlows(); }
  async function deleteFlow(id: number) { await api.deleteFlow(id); await fetchFlows(); }

  return { flows, loading, fetchFlows, createFlow, updateFlow, deleteFlow };
});
