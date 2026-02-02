import { useState } from "react";
import { checkAvailability } from "../../services/inventoryService";
import { useNavigate } from "react-router-dom";

const CheckAvailability = () => {
  const navigate = useNavigate();

  const [params, setParams] = useState({
    productId: "",
    warehouseId: "",
    quantity: "",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setParams({
      ...params,
      [e.target.name]: e.target.value,
    });
  };

  const check = async () => {
    if (!params.productId || !params.warehouseId || !params.quantity) {
      alert("All fields are required");
      return;
    }

    try {
      const res = await checkAvailability({
        productId: Number(params.productId),
        warehouseId: Number(params.warehouseId),
        quantity: Number(params.quantity),
      });
      setResult(res.data);
    } catch {
      alert("Error checking availability");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Check Stock Availability</h2>

        <div style={styles.form}>
          <div style={styles.field}>
            <label>Product ID</label>
            <input
              type="number"
              name="productId"
              value={params.productId}
              onChange={handleChange}
              required
            />
          </div>

          <div style={styles.field}>
            <label>Warehouse ID</label>
            <input
              type="number"
              name="warehouseId"
              value={params.warehouseId}
              onChange={handleChange}
              required
            />
          </div>

          <div style={styles.field}>
            <label>Required Quantity</label>
            <input
              type="number"
              name="quantity"
              value={params.quantity}
              onChange={handleChange}
              required
            />
          </div>

          <div style={styles.actions}>
            <button onClick={check} style={styles.checkBtn}>
              Check Availability
            </button>

            <button
              type="button"
              style={styles.cancelBtn}
              onClick={() => navigate("/inventory")}
            >
              Back
            </button>
          </div>

          {/* ===== Result ===== */}
          {result !== null && (
            <div
              style={{
                ...styles.result,
                backgroundColor: result ? "#dcfce7" : "#fee2e2",
                color: result ? "#166534" : "#991b1b",
              }}
            >
              {result ? "Available ✅" : "Not Available ❌"}
            </div>
          )}
        </div>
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

  checkBtn: {
    flex: 1,
    backgroundColor: "#14b8a6",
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

  result: {
    marginTop: "15px",
    padding: "10px",
    borderRadius: "6px",
    textAlign: "center",
    fontWeight: "600",
  },
};

export default CheckAvailability;
