import { useState } from "react";
import { createShipmentEvent } from "../../services/shipmentEventService";
import { useParams, useNavigate } from "react-router-dom";

const CreateShipmentEvent = () => {
  const { shipmentId } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState({
    eventType: "CREATED",
    location: "",
    latitude: "",
    longitude: "",
    description: "",
  });

  const submit = async (e) => {
    e.preventDefault();

    try {
      await createShipmentEvent(shipmentId, {
        eventType: event.eventType,
        location: event.location,
        latitude: event.latitude ? Number(event.latitude) : null,
        longitude: event.longitude ? Number(event.longitude) : null,
        description: event.description,
      });

      alert("Shipment event created successfully");
      navigate(`/shipments/${shipmentId}/events`);
    } catch (err) {
      alert("Not authorized or invalid data");
    }
  };

  return (
    <form onSubmit={submit} style={styles.form}>
      <h2>Create Shipment Event</h2>

      {/* ✅ ENUM DROPDOWN */}
      <select
        value={event.eventType}
        onChange={(e) =>
          setEvent({ ...event, eventType: e.target.value })
        }
        required
      >
        <option value="CREATED">CREATED</option>
        <option value="PICKED_UP">PICKED_UP</option>
        <option value="IN_TRANSIT">IN_TRANSIT</option>
        <option value="DELIVERED">DELIVERED</option>
        <option value="FAILED">FAILED</option>
      </select>

      <input
        placeholder="Location"
        value={event.location}
        onChange={(e) =>
          setEvent({ ...event, location: e.target.value })
        }
        required
      />

      <input
        type="number"
        step="any"
        placeholder="Latitude (optional)"
        value={event.latitude}
        onChange={(e) =>
          setEvent({ ...event, latitude: e.target.value })
        }
      />

      <input
        type="number"
        step="any"
        placeholder="Longitude (optional)"
        value={event.longitude}
        onChange={(e) =>
          setEvent({ ...event, longitude: e.target.value })
        }
      />

      <textarea
        placeholder="Description"
        value={event.description}
        onChange={(e) =>
          setEvent({ ...event, description: e.target.value })
        }
      />

      <button type="submit">Create Event</button>
    </form>
  );
};

const styles = {
  form: {
    maxWidth: "420px",
    margin: "30px auto",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
};

export default CreateShipmentEvent;
