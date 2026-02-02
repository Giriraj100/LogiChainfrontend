import { useEffect, useState } from "react";
import {
  getShipmentEvents,
  deleteShipmentEvent,
  getLatestShipmentEvent,
  getShipmentEventById,
} from "../../services/shipmentEventService";
import { useParams, useNavigate, Link } from "react-router-dom";

const ShipmentEvents = () => {
  const { shipmentId } = useParams();
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [latestEvent, setLatestEvent] = useState(null);
  const [searchEventId, setSearchEventId] = useState("");

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = () => {
    getShipmentEvents(shipmentId)
      .then((res) => setEvents(res.data.content || res.data))
      .catch(() => alert("Failed to load shipment events"));
  };

  const handleGetLatestEvent = () => {
    getLatestShipmentEvent(shipmentId)
      .then((res) => setLatestEvent(res.data))
      .catch(() => alert("No latest event found"));
  };

  const handleGetEventById = () => {
    if (!searchEventId) {
      alert("Enter Event ID");
      return;
    }

    getShipmentEventById(shipmentId, searchEventId)
      .then((res) => {
        const e = res.data;
        alert(
          `Event Details:
ID: ${e.id}
Type: ${e.eventType}
Location: ${e.location}
Description: ${e.description || "—"}
Time: ${
            e.eventTimestamp
              ? new Date(e.eventTimestamp).toLocaleString()
              : "N/A"
          }`
        );
      })
      .catch(() => alert("Event not found"));
  };

  const handleDelete = (eventId) => {
    if (window.confirm("Delete this event?")) {
      deleteShipmentEvent(shipmentId, eventId)
        .then(loadEvents)
        .catch(() => alert("Not authorized"));
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <h2>Shipment Events</h2>

          <Link
            to={`/shipments/${shipmentId}/events/new`}
            style={styles.addBtn}
          >
            + Add Event
          </Link>
        </div>

        {/* ===== Action Buttons ===== */}
        <div style={styles.actionsRow}>
          <button style={styles.primaryBtn} onClick={handleGetLatestEvent}>
            Get Latest Event
          </button>

          <input
            type="number"
            placeholder="Enter Event ID"
            value={searchEventId}
            onChange={(e) => setSearchEventId(e.target.value)}
            style={styles.input}
          />

          <button style={styles.primaryBtn} onClick={handleGetEventById}>
            Get Event By ID
          </button>

          <button style={styles.secondaryBtn} onClick={loadEvents}>
            Refresh All Events
          </button>
        </div>

        {/* Latest Event Display */}
        {latestEvent && (
          <div style={styles.latestBox}>
            <strong>Latest Event:</strong>{" "}
            {latestEvent.eventType} at {latestEvent.location}
          </div>
        )}

        {/* ===== Table ===== */}
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Type</th>
                <th>Location</th>
                <th>Description</th>
                <th>Time</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {events.length === 0 && (
                <tr>
                  <td colSpan="6" style={styles.noData}>
                    No events found
                  </td>
                </tr>
              )}

              {events.map((e) => (
                <tr key={e.id}>
                  <td>{e.id}</td>
                  <td>{e.eventType}</td>
                  <td>{e.location}</td>
                  <td>{e.description || "—"}</td>
                  <td>
                    {e.eventTimestamp
                      ? new Date(e.eventTimestamp).toLocaleString()
                      : "N/A"}
                  </td>
                  <td>
                    <button
                      style={styles.deleteBtn}
                      onClick={() => handleDelete(e.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button style={styles.backBtn} onClick={() => navigate("/shipments")}>
          Back
        </button>
      </div>
    </div>
  );
};

/* ================= STYLES ================= */

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#14b8a6",
    padding: "30px",
    display: "flex",
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#fff",
    width: "100%",
    maxWidth: "1100px",
    borderRadius: "10px",
    padding: "20px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "15px",
  },
  actionsRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginBottom: "15px",
  },
  input: {
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  primaryBtn: {
    backgroundColor: "#0ea5e9",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  secondaryBtn: {
    backgroundColor: "#64748b",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  deleteBtn: {
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  latestBox: {
    backgroundColor: "#e2e8f0",
    padding: "10px",
    borderRadius: "5px",
    marginBottom: "10px",
  },
  tableWrapper: {
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  noData: {
    textAlign: "center",
    padding: "20px",
  },
  backBtn: {
    marginTop: "15px",
    padding: "8px 12px",
    borderRadius: "5px",
    backgroundColor: "#64748b",
    color: "white",
    border: "none",
  },
  addBtn: {
    textDecoration: "none",
    backgroundColor: "#14b8a6",
    color: "white",
    padding: "8px 14px",
    borderRadius: "6px",
  },
};

export default ShipmentEvents;
