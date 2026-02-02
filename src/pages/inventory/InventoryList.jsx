import { useEffect, useState } from "react";
import {
  getInventory,
  getLowStock,
  reserveStock,
  releaseStock,
} from "../../services/inventoryService";
import { Link } from "react-router-dom";

const InventoryList = () => {
  const [inventory, setInventory] = useState([]);
  const [warehouseId, setWarehouseId] = useState("");
  const [productId, setProductId] = useState("");

  const loadInventory = () => {
    getInventory({
      warehouseId: warehouseId || undefined,
      productId: productId || undefined,
    })
      .then((res) => setInventory(res.data.content || res.data))
      .catch(() => alert("Failed to load inventory"));
  };

  useEffect(() => {
    loadInventory();
  }, []);

  const loadLowStock = () => {
    if (!warehouseId) return alert("Enter warehouse ID");
    getLowStock(warehouseId)
      .then((res) => setInventory(res.data))
      .catch(() => alert("Failed to load low stock"));
  };

  /* ================= RESERVE ================= */
  const handleReserve = async (item) => {
    const qty = prompt("Enter quantity to reserve:");
    if (!qty || qty <= 0) return;

    const available = item.quantity - (item.reservedQuantity || 0);
    if (qty > available) {
      alert("Not enough available stock");
      return;
    }

    try {
      await reserveStock(item.id, { quantity: Number(qty) });
      alert("Stock reserved successfully");
      loadInventory();
    } catch {
      alert("Failed to reserve stock");
    }
  };

  /* ================= RELEASE ================= */
  const handleRelease = async (item) => {
    const qty = prompt("Enter quantity to release:");
    if (!qty || qty <= 0) return;

    if (qty > item.reservedQuantity) {
      alert("Cannot release more than reserved quantity");
      return;
    }

    try {
      await releaseStock(item.id, { quantity: Number(qty) });
      alert("Stock released successfully");
      loadInventory();
    } catch {
      alert("Failed to release stock");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <h2>Inventory</h2>
          <div style={styles.headerActions}>
            <Link to="/inventory/new" style={styles.addBtn}>
              + Add Inventory
            </Link>
            <Link to="/inventory/transfer" style={styles.transferBtn}>
              Transfer Stock
            </Link>
          </div>
        </div>

        {/* Filters */}
        <div style={styles.filters}>
          <input
            style={styles.input}
            placeholder="Warehouse ID"
            value={warehouseId}
            onChange={(e) => setWarehouseId(e.target.value)}
          />
          <input
            style={styles.input}
            placeholder="Product ID"
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
          />
          <button style={styles.filterBtn} onClick={loadInventory}>
            Filter
          </button>
          <button style={styles.lowStockBtn} onClick={loadLowStock}>
            Low Stock
          </button>
        </div>

        {/* Table */}
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.center}>ID</th>
                <th style={styles.center}>Product</th>
                <th style={styles.center}>Warehouse</th>
                <th style={styles.center}>Total</th>
                <th style={styles.center}>Reserved</th>
                <th style={styles.center}>Available</th>
                <th style={styles.center}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {inventory.length === 0 && (
                <tr>
                  <td colSpan="7" style={styles.emptyState}>
                    No inventory found
                  </td>
                </tr>
              )}

              {inventory.map((i) => {
                const available =
                  i.quantity - (i.reservedQuantity || 0);

                return (
                  <tr key={i.id}>
                    <td style={styles.center}>{i.id}</td>
                    <td style={styles.center}>{i.productId}</td>
                    <td style={styles.center}>{i.warehouseId}</td>
                    <td style={styles.center}>{i.quantity}</td>
                    <td style={styles.center}>
                      {i.reservedQuantity || 0}
                    </td>

                    <td style={styles.center}>
                      <span
                        style={{
                          ...styles.qtyBadge,
                          backgroundColor:
                            available <= 10
                              ? "#fee2e2"
                              : "#dcfce7",
                          color:
                            available <= 10
                              ? "#991b1b"
                              : "#166534",
                        }}
                      >
                        {available}
                      </span>
                    </td>

                    <td style={styles.center}>
                      <div style={styles.actionWrap}>
                        <button
                          style={styles.reserveBtn}
                          onClick={() => handleReserve(i)}
                        >
                          Reserve
                        </button>

                        <button
                          style={styles.releaseBtn}
                          onClick={() => handleRelease(i)}
                        >
                          Release
                        </button>

                        <Link
                          to={`/inventory/update/${i.id}`}
                          style={styles.updateBtn}
                        >
                          Update
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* ================= RESPONSIVE STYLES ================= */

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #14b8a6, #0f766e)",
    padding: "20px",
    display: "flex",
    justifyContent: "center",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "20px",
    width: "100%",
    maxWidth: "1200px",
    boxShadow: "0 15px 35px rgba(0,0,0,0.15)",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "10px",
    marginBottom: "15px",
  },

  headerActions: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },

  addBtn: {
    textDecoration: "none",
    backgroundColor: "#14b8a6",
    color: "white",
    padding: "8px 14px",
    borderRadius: "6px",
  },

  transferBtn: {
    textDecoration: "none",
    backgroundColor: "#3b82f6",
    color: "white",
    padding: "8px 14px",
    borderRadius: "6px",
  },

  filters: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "15px",
  },

  input: {
    padding: "10px",
    minWidth: "160px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    flex: "1",
  },

  filterBtn: {
    backgroundColor: "#0d9488",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "6px",
  },

  lowStockBtn: {
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "6px",
  },

  tableWrapper: {
    overflowX: "auto",
    borderRadius: "10px",
    border: "1px solid #eee",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: "750px",
  },

  center: {
    textAlign: "center",
    padding: "12px",
    borderBottom: "1px solid #f1f1f1",
  },

  qtyBadge: {
    padding: "4px 12px",
    borderRadius: "20px",
    fontWeight: "600",
  },

  actionWrap: {
    display: "flex",
    gap: "6px",
    justifyContent: "center",
    flexWrap: "wrap",
  },

  reserveBtn: {
    backgroundColor: "#6366f1",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
  },

  releaseBtn: {
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
  },

  updateBtn: {
    backgroundColor: "#f59e0b",
    color: "white",
    padding: "6px 10px",
    borderRadius: "6px",
    textDecoration: "none",
  },

  emptyState: {
    textAlign: "center",
    padding: "30px",
    color: "#777",
  },
};

export default InventoryList;
