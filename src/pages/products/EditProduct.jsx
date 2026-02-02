import { useEffect, useState } from "react";
import { getProductById, updateProduct } from "../../services/productService";
import { useParams, useNavigate } from "react-router-dom";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    sku: "",
    name: "",
    price: "",
    weight: "",
    isActive: true,
  });

  // GET product by ID
  useEffect(() => {
    getProductById(id)
      .then((res) => {
        const p = res.data;
        setProduct({
          sku: p.sku || "",
          name: p.name || "",
          price: p.price || "",
          weight: p.weight || "",
          isActive: p.isActive ?? true,
        });
      })
      .catch(() => alert("Product not found"));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProduct({
      ...product,
      [name]:
        name === "isActive" ? value === "true" : value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      await updateProduct(id, {
        sku: product.sku,
        name: product.name,
        price: Number(product.price),
        weight: Number(product.weight),
        isActive: product.isActive,
      });

      alert("Product updated successfully");
      navigate("/products");
    } catch {
      alert("Only ADMIN / WAREHOUSE_MANAGER can update product");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Edit Product</h2>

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

          <div style={styles.field}>
            <label>Status</label>
            <select
              name="isActive"
              value={product.isActive.toString()}
              onChange={handleChange}
            >
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>
          </div>

          <div style={styles.actions}>
            <button type="submit" style={styles.saveBtn}>
              Update Product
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

export default EditProduct;
