import { useState } from "react";
import { createProduct } from "../../services/productService";
import { useNavigate } from "react-router-dom";

const CreateProduct = () => {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    sku: "",
    name: "",
    price: "",
    weight: "",
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      await createProduct({
        sku: product.sku,
        name: product.name,
        price: Number(product.price),
        weight: Number(product.weight),
      });

      alert("Product created successfully");
      navigate("/products");
    } catch {
      alert("Only ADMIN or WAREHOUSE_MANAGER can create products");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Product</h2>

        <form onSubmit={submit} style={styles.form}>
          <div style={styles.field}>
            <label>SKU</label>
            <input
              name="sku"
              value={product.sku}
              onChange={handleChange}
              required
            />
          </div>

          <div style={styles.field}>
            <label>Product Name</label>
            <input
              name="name"
              value={product.name}
              onChange={handleChange}
              required
            />
          </div>

          <div style={styles.field}>
            <label>Price</label>
            <input
              name="price"
              type="number"
              step="0.01"
              value={product.price}
              onChange={handleChange}
              required
            />
          </div>

          <div style={styles.field}>
            <label>Weight (kg)</label>
            <input
              name="weight"
              type="number"
              step="0.01"
              value={product.weight}
              onChange={handleChange}
              required
            />
          </div>

          <div style={styles.actions}>
            <button type="submit" style={styles.saveBtn}>
              Create Product
            </button>

            <button
              type="button"
              style={styles.cancelBtn}
              onClick={() => navigate("/products")}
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

export default CreateProduct;
