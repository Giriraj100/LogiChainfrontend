import { useState } from "react";
import { updateStock } from "../../services/inventoryService";
import { useParams, useNavigate } from "react-router-dom";

const UpdateStock = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState({
    quantityChange: "",
    type: "STOCK_IN",
  });

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!data.quantityChange) {
      alert("Enter quantity");
      return;
    }

    try {
      await updateStock(id, {
        quantityChange: Number(data.quantityChange),
        type: data.type,
      });

      alert("Stock updated successfully");
      navigate("/inventory");
    } catch {
      alert("Not authorized or invalid data");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Update Stock</h2>

        <form onSubmit={submit} style={styles.form}>
          <div style={styles.field}>
            <label>Quantity Change</label>
            <input
              type="number"
              name="quantityChange"
              value={data.quantityChange}
              onChange={handleChange}
              required
            />
          </div>

          <div style={styles.field}>
            <label>Stock Type</label>
            <select
              name="type"
              value={data.type}
              onChange={handleChange}
            >
              <option value="STOCK_IN">Stock In</option>
              <option value="STOCK_OUT">Stock Out</option>
            </select>
          </div>

          <div style={styles.actions}>
            <button type="submit" style={styles.saveBtn}>
              Update Stock
            </button>

            <button
              type="button"
              style={styles.cancelBtn}
              onClick={() => navigate("/inventory")}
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

export default UpdateStock;
