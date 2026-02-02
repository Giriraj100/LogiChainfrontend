import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createShipment } from "../../services/shipmentService";

const CreateShipment = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    id: 0,
    trackingNumber: "",
    orderId: 0,
    carrierId: 0,
    shipmentStatus: "CREATED",
    currentLocation: "",
    estimatedDeliveryDate: "",
    actualDeliveryDate: "",
    createdAt: new Date().toISOString(),
  });

  const handleSubmit = async () => {
    try {
      await createShipment(form);
      alert("Shipment created successfully");
      navigate("/shipments");
    } catch (err) {
      console.error(err);
      alert("Failed to create shipment");
    }
  };

  const styles = {
    page: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea, #764ba2)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
    },
    card: {
      background: "#fff",
      padding: "30px",
      borderRadius: "12px",
      width: "100%",
      maxWidth: "500px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
      display: "flex",
      flexDirection: "column",
      gap: "15px",
    },
    title: {
      textAlign: "center",
      marginBottom: "10px",
      color: "#333",
    },
    input: {
      padding: "12px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: "14px",
      outline: "none",
      transition: "0.3s",
    },
    button: {
      marginTop: "10px",
      padding: "12px",
      borderRadius: "8px",
      border: "none",
      background: "#667eea",
      color: "#fff",
      fontWeight: "bold",
      cursor: "pointer",
      fontSize: "16px",
      transition: "0.3s",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>📦 Create Shipment</h2>

        <input
          style={styles.input}
          placeholder="Tracking Number"
          onChange={(e) =>
            setForm({ ...form, trackingNumber: e.target.value })
          }
        />

        <input
          style={styles.input}
          placeholder="Order ID"
          type="number"
          onChange={(e) =>
            setForm({ ...form, orderId: Number(e.target.value) })
          }
        />

        <input
          style={styles.input}
          placeholder="Carrier ID"
          type="number"
          onChange={(e) =>
            setForm({ ...form, carrierId: Number(e.target.value) })
          }
        />

        <input
          style={styles.input}
          placeholder="Current Location"
          onChange={(e) =>
            setForm({ ...form, currentLocation: e.target.value })
          }
        />

        <input
          style={styles.input}
          type="datetime-local"
          onChange={(e) =>
            setForm({
              ...form,
              estimatedDeliveryDate: new Date(e.target.value).toISOString(),
            })
          }
        />

        <button
          style={styles.button}
          onMouseOver={(e) => (e.target.style.background = "#5a67d8")}
          onMouseOut={(e) => (e.target.style.background = "#667eea")}
          onClick={handleSubmit}
        >
          🚀 Submit Shipment
        </button>
      </div>
    </div>
  );
};

export default CreateShipment;
