import api from "../api/axios";

// GET ALL
export const getCarriers = (params) =>
  api.get("/api/v1/carriers", { params });

// GET BY ID
export const getCarrierById = (id) =>
  api.get(`/api/v1/carriers/${id}`);

// GET BY CODE
export const getCarrierByCode = (code) =>
  api.get(`/api/v1/carriers/code/${code}`);

// CREATE
export const createCarrier = (data) =>
  api.post("/api/v1/carriers", data);

// UPDATE
export const updateCarrier = (id, data) =>
  api.put(`/api/v1/carriers/${id}`, data);

// DELETE
export const deleteCarrier = (id) =>
  api.delete(`/api/v1/carriers/${id}`);

// ACTIVATE / DEACTIVATE
export const toggleCarrierStatus = (id, isActive) =>
  api.patch(`/api/v1/carriers/${id}/status`, null, {
    params: { isActive },
  });
