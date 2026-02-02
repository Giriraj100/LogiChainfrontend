// src/services/inventoryService.js
import api from "../api/axios";

// ✔ Add inventory
export const addInventory = (data) =>
  api.post("/api/v1/inventory", data);

// ✔ Get all inventory (filters)
export const getInventory = (params) =>
  api.get("/api/v1/inventory", { params });

// ✔ Get inventory by ID
export const getInventoryById = (id) =>
  api.get(`/api/v1/inventory/${id}`);

// ✔ Update stock
export const updateStock = (id, data) =>
  api.put(`/api/v1/inventory/${id}/stock`, data);

// ✔ Reserve stock
export const reserveStock = (id, data) =>
  api.post(`/api/v1/inventory/${id}/reserve`, data);

// ✔ Release stock
export const releaseStock = (id, data) =>
  api.post(`/api/v1/inventory/${id}/release`, data);

// ✔ Low-stock view
export const getLowStock = (warehouseId) =>
  api.get("/api/v1/inventory/low-stock", {
    params: { warehouseId },
  });

// ✔ Transfer stock
export const transferStock = (data) =>
  api.post("/api/v1/inventory/transfer", data);

// ✔ Check availability
export const checkAvailability = (params) =>
  api.get("/api/v1/inventory/check-availability", { params });
