import api from "./index";

export const getSkills = () => api.get("/Skills");
export const getSkill = (id: number) => api.get(`/$skill/${id}`);
export const createSkill = (data: any) => api.post("/skills", data);
export const updateSkill = (id: number, data: any) => api.put(`/$skills/${id}`, data);
export const deleteSkill = (id: number) => api.delete(`/$skills/${id}`);
