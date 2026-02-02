import { useState } from "react";
import { addInventory } from "../../services/inventoryService";
import { useNavigate } from "react-router-dom";

const AddInventory = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    productId: "",
    warehouseId: "",
    quantity: "",
    reservedQuantity: 0,
  });

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!data.productId || !data.warehouseId || !data.quantity) {
      alert("All fields are required");
      return;
    }

    const payload = {
      productId: Number(data.productId),
      warehouseId: Number(data.warehouseId),
      quantity: Number(data.quantity),
      reservedQuantity: Number(data.reservedQuantity),
    };

    try {
      await addInventory(payload);
      alert("Inventory added successfully");
      navigate("/inventory");
    } catch {
      alert("Not authorized or invalid data");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Add Inventory</h2>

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
            <label>Warehouse ID</label>
            <input
              type="number"
              name="warehouseId"
              value={data.warehouseId}
              onChange={handleChange}
              required
            />
          </div>

          <div style={styles.field}>
            <label>Initial Quantity</label>
            <input
              type="number"
              name="quantity"
              value={data.quantity}
              onChange={handleChange}
              required
            />
          </div>

          <div style={styles.field}>
            <label>Reserved Quantity</label>
            <input
              type="number"
              name="reservedQuantity"
              value={data.reservedQuantity}
              onChange={handleChange}
            />
          </div>

          <div style={styles.actions}>
            <button type="submit" style={styles.saveBtn}>
              Add Inventory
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

  saveBtn: {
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
};

export default AddInventory;
