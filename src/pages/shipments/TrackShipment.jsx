import { useState } from "react";
import { trackShipment } from "../../services/shipmentService";

const TrackShipment = () => {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [shipment, setShipment] = useState(null);

  const track = async () => {
    if (!trackingNumber) {
      alert("Please enter tracking number");
      return;
    }

    try {
      const res = await trackShipment(trackingNumber);
      setShipment(res.data);
    } catch {
      alert("Shipment not found");
      setShipment(null);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Track Shipment</h2>

      <div style={styles.search}>
        <input
          placeholder="Enter Tracking Number (e.g. TRK-10001)"
          value={trackingNumber}
          onChange={(e) => setTrackingNumber(e.target.value)}
        />
        <button onClick={track}>Track</button>
      </div>

      {shipment && (
        <div style={styles.card}>
          <h3>Shipment Details</h3>

          <p><b>Tracking Number:</b> {shipment.trackingNumber}</p>
          <p><b>Status:</b> {shipment.shipmentStatus}</p>
          <p><b>Current Location:</b> {shipment.currentLocation}</p>

          <p>
            <b>Estimated Delivery:</b>{" "}
            {shipment.estimatedDeliveryDate
              ? new Date(shipment.estimatedDeliveryDate).toLocaleString()
              : "Not available"}
          </p>

          <p>
            <b>Actual Delivery:</b>{" "}
            {shipment.actualDeliveryDate
              ? new Date(shipment.actualDeliveryDate).toLocaleString()
              : "Not delivered yet"}
          </p>

          <p><b>Order ID:</b> {shipment.orderId}</p>
          <p><b>Carrier ID:</b> {shipment.carrierId}</p>

          <p>
            <b>Created At:</b>{" "}
            {new Date(shipment.createdAt).toLocaleString()}
          </p>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "600px",
    margin: "20px auto",
  },
  search: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  card: {
    padding: "15px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    backgroundColor: "#f8fafc",
  },
};

export default TrackShipment;
