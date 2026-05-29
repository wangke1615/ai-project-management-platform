import api from "./index";

export const getProjects = () => api.get("/Projects");
export const getProject = (id: number) => api.get(`/$project/${id}`);
export const createProject = (data: any) => api.post("/projects", data);
export const updateProject = (id: number, data: any) => api.put(`/$projects/${id}`, data);
export const deleteProject = (id: number) => api.delete(`/$projects/${id}`);
export const startProject = (id: number) => api.post(`/$projects/${id}/start`);
export const pauseProject = (id: number) => api.post(`/$projects/${id}/pause`);
export const getProjectFiles = () => api.get("/ProjectFiles");
