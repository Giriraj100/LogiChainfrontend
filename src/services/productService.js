import api from "../api/axios";

// GET all products (with optional search)
export const getProducts = (search = "") =>
  api.get("/api/v1/products", {
    params: search ? { search } : {},
  });

// GET product by ID
export const getProductById = (id) =>
  api.get(`/api/v1/products/${id}`);

// GET product by SKU
export const getProductBySku = (sku) =>
  api.get(`/api/v1/products/sku/${sku}`);

// CREATE product
export const createProduct = (data) =>
  api.post("/api/v1/products", data);

// UPDATE product (PUT)
export const updateProduct = (id, data) =>
  api.put(`/api/v1/products/${id}`, data);

// DELETE product
export const deleteProduct = (id) =>
  api.delete(`/api/v1/products/${id}`);

// PATCH activate / deactivate
export const toggleProductStatus = (id, isActive) =>
  api.patch(`/api/v1/products/${id}/status`, null, {
    params: { isActive },
  });

// GET availability
export const getProductAvailability = (id) =>
  api.get(`/api/v1/products/${id}/availability`);
