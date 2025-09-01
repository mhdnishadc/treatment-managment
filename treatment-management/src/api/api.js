import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000" });

export const getTreatments = () => API.get("/treatments");
export const postTreatment = (data) => API.post("/treatments", data);
export const deleteTreatment = (id) => API.delete(`/treatments/${id}`);
