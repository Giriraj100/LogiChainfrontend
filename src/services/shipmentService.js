import api from "../api/axios";

/* ================================
   📦 GET ALL SHIPMENTS
================================ */
export const getShipments = (params) =>
  api.get("/api/v1/shipments", { params });

/* ================================
   📦 GET SHIPMENT BY ID
================================ */
export const getShipmentById = (id) =>
  api.get(`/api/v1/shipments/${id}`);

/* ================================
   📦 GET SHIPMENT BY ORDER ID
================================ */
export const getShipmentByOrderId = (orderId) =>
  api.get(`/api/v1/shipments/order/${orderId}`);

/* ================================
   📦 TRACK SHIPMENT
================================ */
export const trackShipment = (trackingNumber) =>
  api.get(`/api/v1/shipments/track/${trackingNumber}`);

/* ================================
   📦 CREATE SHIPMENT
================================ */
export const createShipment = (data) =>
  api.post("/api/v1/shipments", data);

/* ================================
   📦 UPDATE SHIPMENT STATUS
================================ */
export const updateShipmentStatus = (id, data) =>
  api.put(`/api/v1/shipments/${id}/status`, data);

/* ================================
   📦 UPDATE SHIPMENT LOCATION
================================ */
export const updateShipmentLocation = (id, data) =>
  api.put(`/api/v1/shipments/${id}/location`, data);

/* ================================
   📦 DELETE SHIPMENT
================================ */
export const deleteShipment = (id) =>
  api.delete(`/api/v1/shipments/${id}`);

/* ================================
   🚚 MARK AS DELIVERED
   POST /{id}/deliver
   Body: { proofOfDeliveryUrl }
================================ */
export const markShipmentAsDelivered = (id, proofOfDeliveryUrl) =>
  api.post(`/api/v1/shipments/${id}/deliver`, {
    proofOfDeliveryUrl,
  });

/* ================================
   ❌ MARK AS FAILED
   POST /{id}/fail
   Body: { reason }
================================ */
export const markShipmentAsFailed = (id, reason) =>
  api.post(`/api/v1/shipments/${id}/fail`, {
    reason,
  });

/* ================================
   🚫 CANCEL SHIPMENT
   POST /{id}/cancel
   Body: { reason }
================================ */
export const cancelShipment = (id, reason) =>
  api.post(`/api/v1/shipments/${id}/cancel`, {
    reason,
  });
