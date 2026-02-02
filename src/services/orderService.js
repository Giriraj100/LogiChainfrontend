import api from "../api/axios";

export const getAllOrders = () => api.get("/orders");

export const getOrderById = (id) => api.get(`/orders/${id}`);

export const getOrdersByCustomer = (customerId) =>
  api.get(`/orders/customer/${customerId}`);

export const createOrder = (orderData) =>
  api.post("/orders", orderData);

export const updateOrder = (id, orderData) =>
  api.put(`/orders/${id}`, orderData);

export const deleteOrder = (id) =>
  api.delete(`/orders/${id}`);
