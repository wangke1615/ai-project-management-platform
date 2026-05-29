import api from "./index";

export const getAgents = () => api.get("/Agents");
export const getAgent = (id: number) => api.get(`/$agent/${id}`);
export const createAgent = (data: any) => api.post("/agents", data);
export const updateAgent = (id: number, data: any) => api.put(`/$agents/${id}`, data);
export const deleteAgent = (id: number) => api.delete(`/$agents/${id}`);
export const addSkill = (agentId: number, data: any) => api.post(`/agents/${agentId}/skills`, data);
export const getAgentSkills = () => api.get("/AgentSkills");
