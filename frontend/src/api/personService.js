import api from "./axiosClient";

export const getPersons = () => api.get("/api/persons");
