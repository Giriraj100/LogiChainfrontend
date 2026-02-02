import api from "../api/axios";

export const getWarehouses = () =>
  api.get("/api/v1/warehouses");

export const getWarehouseById = (id) =>
  api.get(`/api/v1/warehouses/${id}`);

export const getWarehouseByCode = (code) =>
  api.get(`/api/v1/warehouses/code/${code}`);

export const createWarehouse = (data) =>
  api.post("/api/v1/warehouses", data);

export const updateWarehouse = (id, data) =>
  api.put(`/api/v1/warehouses/${id}`, data);

export const deleteWarehouse = (id) =>
  api.delete(`/api/v1/warehouses/${id}`);

export const getWarehouseCapacity = (id) =>
  api.get(`/api/v1/warehouses/${id}/capacity`);
