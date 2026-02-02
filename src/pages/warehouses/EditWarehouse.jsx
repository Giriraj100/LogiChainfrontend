import { useEffect, useState } from "react";
import {
  getWarehouseById,
  updateWarehouse,
} from "../../services/warehouseService";
import { useParams, useNavigate } from "react-router-dom";

const EditWarehouse = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [warehouse, setWarehouse] = useState({
    code: "",
    name: "",
    location: "",
    capacity: "",
  });

  // ================= GET BY ID =================
  useEffect(() => {
    getWarehouseById(id)
      .then((res) => {
        const data = res.data;
        setWarehouse({
          code: data.code || "",
          name: data.name || "",
          location: data.location || "",
          capacity: data.capacity || "",
        });
      })
      .catch(() => alert("Warehouse not found"));
  }, [id]);

  // ================= UPDATE =================
  const submit = async (e) => {
    e.preventDefault();

    try {
      await updateWarehouse(id, {
        code: warehouse.code,
        name: warehouse.name,
        location: warehouse.location,
        capacity: Number(warehouse.capacity),
      });

      alert("Warehouse updated successfully");
      navigate("/warehouses");
    } catch {
      alert("Only ADMIN can update warehouses");
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={submit} style={styles.card}>
        <h2 style={styles.title}>✏️ Edit Warehouse</h2>
        <p style={styles.subtitle}>
          Update warehouse details in LogiChain
        </p>

        <input
          style={styles.input}
          placeholder="Warehouse Code"
          value={warehouse.code}
          onChange={(e) =>
            setWarehouse({ ...warehouse, code: e.target.value })
          }
          required
        />

        <input
          style={styles.input}
          placeholder="Warehouse Name"
          value={warehouse.name}
          onChange={(e) =>
            setWarehouse({ ...warehouse, name: e.target.value })
          }
          required
        />

        <input
          style={styles.input}
          placeholder="Location"
          value={warehouse.location}
          onChange={(e) =>
            setWarehouse({ ...warehouse, location: e.target.value })
          }
          required
        />

        <input
          style={styles.input}
          type="number"
          placeholder="Capacity"
          value={warehouse.capacity}
          onChange={(e) =>
            setWarehouse({ ...warehouse, capacity: e.target.value })
          }
          required
        />

        <button type="submit" style={styles.button}>
          Update Warehouse
        </button>
      </form>
    </div>
  );
};

/* ===================== STYLES ===================== */

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#14b8a6",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },

  card: {
    backgroundColor: "#ffffff",
    padding: "30px",
    borderRadius: "10px",
    width: "100%",
    maxWidth: "420px",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  },

  title: {
    marginBottom: "5px",
    textAlign: "center",
  },

  subtitle: {
    textAlign: "center",
    color: "#555",
    fontSize: "14px",
    marginBottom: "10px",
  },

  input: {
    padding: "10px",
    fontSize: "14px",
    borderRadius: "5px",
    border: "1px solid #ddd",
    outline: "none",
  },

  button: {
    marginTop: "10px",
    backgroundColor: "#14b8a6",
    color: "#ffffff",
    padding: "10px",
    fontSize: "16px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default EditWarehouse;
