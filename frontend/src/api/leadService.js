import api from "./axiosClient";

export const getLeads = () => api.get("/api/leads");
export const createLead = (data) => api.post("/api/leads", data);
export const updateLead = (id, data) => api.put(`/api/leads/${id}`, data);
export const deleteLead = (id) => api.delete(`/api/leads/${id}`);
