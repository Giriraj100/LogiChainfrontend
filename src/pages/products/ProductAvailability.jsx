import { useEffect, useState } from "react";
import { getProductAvailability } from "../../services/productService";
import { useParams, useNavigate } from "react-router-dom";

const ProductAvailability = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [availability, setAvailability] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProductAvailability(id)
      .then((res) => {
        setAvailability(res.data);
        setLoading(false);
      })
      .catch(() => {
        alert("Failed to load availability");
        navigate("/products");
      });
  }, [id, navigate]);

  if (loading) {
    return (
      <div style={styles.loading}>
        Loading product availability...
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Product Availability</h2>

        <div style={styles.row}>
          <span>Product ID</span>
          <span>{availability.productId}</span>
        </div>

        <div style={styles.row}>
          <span>Total Stock</span>
          <span>{availability.totalStock}</span>
        </div>

        <div style={styles.row}>
          <span>Total Reserved</span>
          <span>{availability.totalReserved}</span>
        </div>

        <div style={styles.row}>
          <span>Available Stock</span>
          <span
            style={{
              ...styles.badge,
              backgroundColor:
                availability.availableStock > 0
                  ? "#dcfce7"
                  : "#fee2e2",
              color:
                availability.availableStock > 0
                  ? "#166534"
                  : "#991b1b",
            }}
          >
            {availability.availableStock}
          </span>
        </div>

        <button
          style={styles.backBtn}
          onClick={() => navigate("/products")}
        >
          Back to Products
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
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },

  loading: {
    minHeight: "100vh",
    backgroundColor: "#14b8a6",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    fontSize: "16px",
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
    textAlign: "center",
    marginBottom: "20px",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 0",
    borderBottom: "1px solid #e5e7eb",
    fontSize: "14px",
  },

  badge: {
    padding: "4px 12px",
    borderRadius: "12px",
    fontSize: "13px",
    fontWeight: "600",
  },

  backBtn: {
    marginTop: "20px",
    width: "100%",
    backgroundColor: "#64748b",
    border: "none",
    color: "white",
    padding: "10px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "15px",
  },
};

export default ProductAvailability;
