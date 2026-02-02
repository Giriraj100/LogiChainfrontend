import api from "../api/axios";

// CREATE TRANSACTION
export const createInventoryTransaction = (data) =>
  api.post("/api/v1/inventory-transactions", data);

// GET BY INVENTORY ID
export const getInventoryTransactions = (inventoryId, params) =>
  api.get("/api/v1/inventory-transactions", {
    params: { inventoryId, ...params },
  });

// GET BY ID
export const getInventoryTransactionById = (id) =>
  api.get(`/api/v1/inventory-transactions/${id}`);

// GET BY REFERENCE ID
export const getTransactionsByReferenceId = (referenceId, referenceType) =>
  api.get(`/api/v1/inventory-transactions/reference/${referenceId}`, {
    params: { referenceType },
  });

// DELETE TRANSACTION
export const deleteInventoryTransaction = (id) =>
  api.delete(`/api/v1/inventory-transactions/${id}`);
