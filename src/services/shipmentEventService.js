// import api from "../api/axios";

// export const getShipmentEvents = (shipmentId, params) =>
//   api.get(`/api/v1/shipments/${shipmentId}/events`, { params });

// export const getLatestShipmentEvent = (shipmentId) =>
//   api.get(`/api/v1/shipments/${shipmentId}/events/latest`);

// export const createShipmentEvent = (shipmentId, data) =>
//   api.post(`/api/v1/shipments/${shipmentId}/events`, data);

// export const deleteShipmentEvent = (shipmentId, eventId) =>
//   api.delete(`/api/v1/shipments/${shipmentId}/events/${eventId}`);

import api from "../api/axios";

// 1. Get all events of a shipment
export const getShipmentEvents = (shipmentId, params) =>
  api.get(`/api/v1/shipments/${shipmentId}/events`, { params });

// 2. Get latest event
export const getLatestShipmentEvent = (shipmentId) =>
  api.get(`/api/v1/shipments/${shipmentId}/events/latest`);

// 3. Create event
export const createShipmentEvent = (shipmentId, data) =>
  api.post(`/api/v1/shipments/${shipmentId}/events`, data);

// 4. Delete event
export const deleteShipmentEvent = (shipmentId, eventId) =>
  api.delete(`/api/v1/shipments/${shipmentId}/events/${eventId}`);

// 5. ✅ Get event by ID (Missing one — now added)
export const getShipmentEventById = (shipmentId, eventId) =>
  api.get(`/api/v1/shipments/${shipmentId}/events/${eventId}`);
