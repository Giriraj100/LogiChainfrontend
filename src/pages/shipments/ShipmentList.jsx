import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getShipments,
  getShipmentById,
  getShipmentByOrderId,
  updateShipmentStatus,
  updateShipmentLocation,
  deleteShipment,
  markShipmentAsDelivered,
  markShipmentAsFailed,
  cancelShipment,
} from "../../services/shipmentService";

const STATUS_OPTIONS = [
  "CREATED",
  "IN_TRANSIT",
  "DELIVERED",
  "FAILED",
  "CANCELLED",
];

const ShipmentList = () => {
  const [shipments, setShipments] = useState([]);
  const [shipmentId, setShipmentId] = useState("");
  const [orderId, setOrderId] = useState("");
  const [statusUpdates, setStatusUpdates] = useState({});

  useEffect(() => {
    loadShipments();
  }, []);

  const loadShipments = () => {
    getShipments()
      .then((res) => {
        const data = res.data?.content || res.data || [];
        setShipments(Array.isArray(data) ? data : [data]);
      })
      .catch(() => alert("Failed to load shipments"));
  };

  const handleGetById = async () => {
    if (!shipmentId) return;
    try {
      const res = await getShipmentById(shipmentId);
      setShipments(res.data ? [res.data] : []);
    } catch {
      alert("Shipment not found");
    }
  };

  const handleGetByOrderId = async () => {
    if (!orderId) return;
    try {
      const res = await getShipmentByOrderId(orderId);
      const data = res.data;
      setShipments(Array.isArray(data) ? data : [data]);
    } catch {
      alert("No shipments found");
      setShipments([]);
    }
  };

  const handleStatusUpdate = async (shipment) => {
    const selectedStatus = statusUpdates[shipment.id];
    if (!selectedStatus) return alert("Select status first");

    try {
      await updateShipmentStatus(shipment.id, {
        status: selectedStatus,
        location: shipment.currentLocation || "",
      });
      alert("Status updated");
      loadShipments();
    } catch {
      alert("Failed to update status");
    }
  };

  const handleLocationUpdate = async (shipment) => {
    const location = prompt("Enter new location:");
    if (!location) return;

    try {
      await updateShipmentLocation(shipment.id, {
        location,
        latitude: 0,
        longitude: 0,
      });
      alert("Location updated");
      loadShipments();
    } catch {
      alert("Failed to update location");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete shipment?")) return;
    try {
      await deleteShipment(id);
      alert("Deleted");
      loadShipments();
    } catch {
      alert("Delete failed");
    }
  };

  /* ================= NEW ACTIONS ================= */

  const handleDeliver = async (shipment) => {
    const url = prompt("Enter Proof of Delivery URL:");
    if (!url) return;

    try {
      await markShipmentAsDelivered(shipment.id, url);
      alert("Shipment marked as Delivered");
      loadShipments();
    } catch {
      alert("Failed to mark as delivered");
    }
  };

  const handleFail = async (shipment) => {
    const reason = prompt("Enter failure reason:");
    if (!reason) return;

    try {
      await markShipmentAsFailed(shipment.id, reason);
      alert("Shipment marked as Failed");
      loadShipments();
    } catch {
      alert("Failed to mark as failed");
    }
  };

  const handleCancel = async (shipment) => {
    const reason = prompt("Enter cancel reason:");
    if (!reason) return;

    try {
      await cancelShipment(shipment.id, reason);
      alert("Shipment Cancelled");
      loadShipments();
    } catch {
      alert("Failed to cancel shipment");
    }
  };

  /* ================= UTILITIES ================= */

  const formatDate = (date) =>
    date ? new Date(date).toLocaleString() : "-";

  const getStatusClass = (status) => {
    switch (status) {
      case "DELIVERED":
        return "badge green";
      case "IN_TRANSIT":
        return "badge blue";
      case "FAILED":
        return "badge red";
      case "CANCELLED":
        return "badge gray";
      default:
        return "badge yellow";
    }
  };

  return (
    <div className="container">
      <style>{styles}</style>

      <h2 className="title">📦 Shipment Management</h2>

      <div className="toolbar">
        <input
          placeholder="Shipment ID"
          value={shipmentId}
          onChange={(e) => setShipmentId(e.target.value)}
        />
        <button onClick={handleGetById}>Get by ID</button>

        <input
          placeholder="Order ID"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
        />
        <button onClick={handleGetByOrderId}>Get by Order</button>

        <button onClick={loadShipments}>Load All</button>

        <Link to="/shipments/new">
          <button className="primary">+ Create</button>
        </Link>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Tracking</th>
              <th>Order</th>
              <th>Carrier</th>
              <th>Status</th>
              <th>Update</th>
              <th>Location</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {shipments.length > 0 ? (
              shipments.map((s) => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td>{s.trackingNumber}</td>
                  <td>{s.orderId}</td>
                  <td>{s.carrierId}</td>
                  <td>
                    <span className={getStatusClass(s.shipmentStatus)}>
                      {s.shipmentStatus}
                    </span>
                  </td>
                  <td>
                    <select
                      value={statusUpdates[s.id] || ""}
                      onChange={(e) =>
                        setStatusUpdates({
                          ...statusUpdates,
                          [s.id]: e.target.value,
                        })
                      }
                    >
                      <option value="">Select</option>
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st}>{st}</option>
                      ))}
                    </select>
                    <button onClick={() => handleStatusUpdate(s)}>
                      Save
                    </button>
                  </td>
                  <td>{s.currentLocation}</td>
                  <td>{formatDate(s.createdAt)}</td>
                  <td>
                    <button onClick={() => handleLocationUpdate(s)}>📍</button>
                    <button onClick={() => handleDeliver(s)}>✅</button>
                    <button onClick={() => handleFail(s)}>❌</button>
                    <button onClick={() => handleCancel(s)}>🚫</button>

                    <Link to={`/shipments/${s.id}/events`}>
                      <button>Events</button>
                    </Link>

                    <button onClick={() => handleDelete(s.id)}>🗑️</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="empty">
                  No shipments found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const styles = `
.container {
  padding: 20px;
  font-family: Arial, sans-serif;
}
.title {
  text-align: center;
  margin-bottom: 20px;
}
.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  margin-bottom: 20px;
}
.toolbar input {
  padding: 8px;
  border-radius: 6px;
  border: 1px solid #ccc;
}
button {
  padding: 8px 12px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  background: #eee;
}
button:hover {
  background: #ddd;
}
.primary {
  background: #4cafef;
  color: white;
}
.table-wrapper {
  overflow-x: auto;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 12px;
  border-bottom: 1px solid #ddd;
  text-align: center;
}
tr:hover {
  background: #f9f9f9;
}
.badge {
  padding: 5px 10px;
  border-radius: 12px;
  color: white;
  font-size: 12px;
}
.green { background: #4caf50; }
.blue { background: #2196f3; }
.red { background: #f44336; }
.gray { background: #9e9e9e; }
.yellow { background: #ff9800; }
.empty {
  padding: 20px;
  text-align: center;
}
`;

export default ShipmentList;
