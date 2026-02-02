import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getProducts,
  deleteProduct,
  toggleProductStatus,
  getProductById,
  getProductBySku,
} from "../../services/productService";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [searchId, setSearchId] = useState("");
  const [searchSku, setSearchSku] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    getProducts()
      .then((res) => setProducts(res.data.content || res.data))
      .catch(() => alert("Failed to load products"));
  };

  const searchById = () => {
    if (!searchId) return alert("Enter Product ID");
    getProductById(searchId)
      .then((res) => setProducts([res.data]))
      .catch(() => alert("Product not found"));
  };

  const searchBySku = () => {
    if (!searchSku) return alert("Enter SKU");
    getProductBySku(searchSku)
      .then((res) => setProducts([res.data]))
      .catch(() => alert("Product not found"));
  };

  const clearSearch = () => {
    setSearchId("");
    setSearchSku("");
    loadProducts();
  };

  const remove = (id) => {
    if (window.confirm("Delete product?")) {
      deleteProduct(id)
        .then(loadProducts)
        .catch(() =>
          alert("Only ADMIN / WAREHOUSE_MANAGER can delete")
        );
    }
  };

  const toggleStatus = (product) => {
    toggleProductStatus(product.id, !product.isActive)
      .then(loadProducts)
      .catch(() => alert("Not authorized"));
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* ===== Header ===== */}
        <div style={styles.header}>
          <h2>Products</h2>
          <Link to="/products/new" style={styles.addBtn}>
            + Create Product
          </Link>
        </div>

        {/* ===== Search Section ===== */}
        <div style={styles.searchBar}>
          <input
            type="number"
            placeholder="Search by ID"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            style={styles.input}
          />
          <button onClick={searchById} style={styles.searchBtn}>
            Search ID
          </button>

          <input
            type="text"
            placeholder="Search by SKU"
            value={searchSku}
            onChange={(e) => setSearchSku(e.target.value)}
            style={styles.input}
          />
          <button onClick={searchBySku} style={styles.searchBtn}>
            Search SKU
          </button>

          <button onClick={clearSearch} style={styles.clearBtn}>
            Reset
          </button>
        </div>

        {/* ===== Table ===== */}
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={{ width: "70px", textAlign: "center" }}>ID</th>
                <th style={{ width: "140px", textAlign: "center" }}>SKU</th>
                <th style={{ width: "220px", textAlign: "center" }}>
                  Name
                </th>
                <th style={{ width: "140px", textAlign: "center" }}>
                  Price
                </th>
                <th style={{ width: "140px", textAlign: "center" }}>
                  Weight (kg)
                </th>
                <th style={{ width: "140px", textAlign: "center" }}>
                  Status
                </th>
                <th style={{ width: "320px", textAlign: "center" }}>
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {products.length === 0 && (
                <tr>
                  <td colSpan="7" style={styles.noData}>
                    No products found
                  </td>
                </tr>
              )}

              {products.map((p) => (
                <tr key={p.id}>
                  <td style={styles.center}>{p.id}</td>
                  <td style={styles.center}>{p.sku}</td>
                  <td style={styles.center}>{p.name}</td>
                  <td style={styles.center}>₹{p.price}</td>
                  <td style={styles.center}>{p.weight}</td>

                  <td style={styles.center}>
                    <span
                      style={{
                        ...styles.statusBadge,
                        backgroundColor: p.isActive
                          ? "#dcfce7"
                          : "#fee2e2",
                        color: p.isActive
                          ? "#166534"
                          : "#991b1b",
                      }}
                    >
                      {p.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>

                  <td style={styles.center}>
                    <div style={styles.actionGroup}>
                      <button
                        style={styles.toggleBtn}
                        onClick={() => toggleStatus(p)}
                      >
                        {p.isActive ? "Deactivate" : "Activate"}
                      </button>

                      <Link
                        to={`/products/edit/${p.id}`}
                        style={styles.editBtn}
                      >
                        Edit
                      </Link>

                      <Link
                        to={`/products/${p.id}/availability`}
                        style={styles.viewBtn}
                      >
                        Availability
                      </Link>

                      <button
                        style={styles.deleteBtn}
                        onClick={() => remove(p.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
    padding: "30px 15px",
    display: "flex",
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#fff",
    width: "100%",
    maxWidth: "1200px",
    borderRadius: "10px",
    padding: "20px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "10px",
  },
  searchBar: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginTop: "15px",
  },
  input: {
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  searchBtn: {
    backgroundColor: "#0d9488",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  clearBtn: {
    backgroundColor: "#64748b",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  addBtn: {
    textDecoration: "none",
    backgroundColor: "#14b8a6",
    color: "white",
    padding: "8px 14px",
    borderRadius: "6px",
    fontSize: "14px",
  },
  tableWrapper: {
    marginTop: "20px",
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    tableLayout: "fixed",
  },
  center: {
    textAlign: "center",
    padding: "10px",
  },
  noData: {
    textAlign: "center",
    padding: "20px",
    color: "#777",
  },
  statusBadge: {
    padding: "4px 12px",
    borderRadius: "12px",
    fontSize: "12px",
    fontWeight: "600",
    display: "inline-block",
    minWidth: "80px",
  },
  actionGroup: {
    display: "flex",
    justifyContent: "center",
    gap: "6px",
    flexWrap: "wrap",
  },
  toggleBtn: {
    backgroundColor: "#0d9488",
    border: "none",
    color: "white",
    padding: "6px 10px",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "12px",
  },
  editBtn: {
    textDecoration: "none",
    backgroundColor: "#f59e0b",
    color: "white",
    padding: "6px 10px",
    borderRadius: "5px",
    fontSize: "12px",
  },
  viewBtn: {
    textDecoration: "none",
    backgroundColor: "#3b82f6",
    color: "white",
    padding: "6px 10px",
    borderRadius: "5px",
    fontSize: "12px",
  },
  deleteBtn: {
    backgroundColor: "#ef4444",
    border: "none",
    color: "white",
    padding: "6px 10px",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "12px",
  },
};

export default ProductList;
