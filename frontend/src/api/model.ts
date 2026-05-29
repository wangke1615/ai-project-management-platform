import api from "./index";

export const getModels = () => api.get("/Models");
export const getModel = (id: number) => api.get(`/$model/${id}`);
export const createModel = (data: any) => api.post("/models", data);
export const updateModel = (id: number, data: any) => api.put(`/$models/${id}`, data);
export const deleteModel = (id: number) => api.delete(`/$models/${id}`);
export const toggleModel = (id: number) => api.put(`/$models/${id}/toggle`);
export const testModel = (data: any) => api.post("/model/test", data);
