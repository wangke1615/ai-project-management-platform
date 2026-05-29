import api from "./index";

export const getFlows = () => api.get("/Flows");
export const getFlow = (id: number) => api.get(`/$flow/${id}`);
export const createFlow = (data: any) => api.post("/flows", data);
export const updateFlow = (id: number, data: any) => api.put(`/$flows/${id}`, data);
export const deleteFlow = (id: number) => api.delete(`/$flows/${id}`);
