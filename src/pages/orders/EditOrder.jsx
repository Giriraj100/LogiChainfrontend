import { useState } from "react";
import { updateOrder } from "../../services/orderService";
import { useParams, useNavigate } from "react-router-dom";

const EditOrder = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [status, setStatus] = useState("PLACED");

  const submit = async (e) => {
    e.preventDefault();

    try {
      await updateOrder(id, { status });
      alert("Order updated successfully");
      navigate("/orders");
    } catch {
      alert("Not authorized or update failed");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Update Order Status</h2>

        <form onSubmit={submit} style={styles.form}>
          <div style={styles.field}>
            <label>Order Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              required
            >
              <option value="PLACED">PLACED</option>
              <option value="SHIPPED">SHIPPED</option>
              <option value="DELIVERED">DELIVERED</option>
              <option value="CANCELLED">CANCELLED</option>
            </select>
          </div>

          <div style={styles.actions}>
            <button type="submit" style={styles.saveBtn}>
              Update Order
            </button>

            <button
              type="button"
              style={styles.cancelBtn}
              onClick={() => navigate("/orders")}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ================= STYLES ================= */

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#14b8a6",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },

  card: {
    backgroundColor: "#fff",
    width: "100%",
    maxWidth: "420px",
    padding: "25px",
    borderRadius: "10px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  },

  title: {
    marginBottom: "20px",
    textAlign: "center",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },

  field: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },

  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },

  saveBtn: {
    flex: 1,
    backgroundColor: "#f59e0b",
    border: "none",
    color: "white",
    padding: "10px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: "500",
  },

  cancelBtn: {
    flex: 1,
    backgroundColor: "#64748b",
    border: "none",
    color: "white",
    padding: "10px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "15px",
  },
};

export default EditOrder;
