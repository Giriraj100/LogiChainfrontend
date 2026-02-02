import { useState } from "react";
import { transferStock } from "../../services/inventoryService";
import { useNavigate } from "react-router-dom";

const TransferStock = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    productId: "",
    fromWarehouseId: "",
    toWarehouseId: "",
    quantity: "",
  });

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    if (
      !data.productId ||
      !data.fromWarehouseId ||
      !data.toWarehouseId ||
      !data.quantity
    ) {
      alert("All fields are required");
      return;
    }

    const payload = {
      productId: Number(data.productId),
      fromWarehouseId: Number(data.fromWarehouseId),
      toWarehouseId: Number(data.toWarehouseId),
      quantity: Number(data.quantity),
    };

    try {
      await transferStock(payload);
      alert("Stock transferred successfully");
      navigate("/inventory");
    } catch {
      alert("Transfer failed or not authorized");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Transfer Stock</h2>

        <form onSubmit={submit} style={styles.form}>
          <div style={styles.field}>
            <label>Product ID</label>
            <input
              type="number"
              name="productId"
              value={data.productId}
              onChange={handleChange}
              required
            />
          </div>

          <div style={styles.field}>
            <label>From Warehouse ID</label>
            <input
              type="number"
              name="fromWarehouseId"
              value={data.fromWarehouseId}
              onChange={handleChange}
              required
            />
          </div>

          <div style={styles.field}>
            <label>To Warehouse ID</label>
            <input
              type="number"
              name="toWarehouseId"
              value={data.toWarehouseId}
              onChange={handleChange}
              required
            />
          </div>

          <div style={styles.field}>
            <label>Quantity</label>
            <input
              type="number"
              name="quantity"
              value={data.quantity}
              onChange={handleChange}
              required
            />
          </div>

          <div style={styles.actions}>
            <button type="submit" style={styles.transferBtn}>
              Transfer Stock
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
    maxWidth: "440px",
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

  transferBtn: {
    flex: 1,
    backgroundColor: "#3b82f6",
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

export default TransferStock;
