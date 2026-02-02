// src/services/returnService.js
import api from "../api/axios";

export const getReturns = () => api.get("/returns");

export const getReturnById = (id) => api.get(`/returns/${id}`);

export const createReturn = (data) => api.post("/returns", data);

export const updateReturn = (id, data) =>
  api.put(`/returns/${id}`, data);

export const deleteReturn = (id) =>
  api.delete(`/returns/${id}`);
