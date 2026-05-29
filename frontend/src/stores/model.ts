import { defineStore } from "pinia";
import { ref } from "vue";
import type { Model } from "@/types";
import * as api from "@/api/model";

export const useModelStore = defineStore("model", () => {
  const models = ref<Model[]>([]);
  const loading = ref(false);

  async function fetchModels() {
    loading.value = true;
    try {
      const res: any = await api.getModels();
      models.value = res.data;
    } finally {
      loading.value = false;
    }
  }

  async function createModel(data: any) {
    await api.createModel(data);
    await fetchModels();
  }

  async function updateModel(id: number, data: any) {
    await api.updateModel(id, data);
    await fetchModels();
  }

  async function deleteModel(id: number) {
    await api.deleteModel(id);
    await fetchModels();
  }

  async function toggleModel(id: number) {
    await api.toggleModel(id);
    await fetchModels();
  }

  async function testModel(data: any) {
    return api.testModel(data);
  }

  return { models, loading, fetchModels, createModel, updateModel, deleteModel, toggleModel, testModel };
});
