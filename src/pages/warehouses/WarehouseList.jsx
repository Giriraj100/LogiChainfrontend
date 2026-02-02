import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getWarehouses,
  getWarehouseByCode,
  getWarehouseById,
  deleteWarehouse,
  getWarehouseCapacity,
} from "../../services/warehouseService";

const WarehouseList = () => {
  const [warehouses, setWarehouses] = useState([]);
  const [searchCode, setSearchCode] = useState("");
  const [searchId, setSearchId] = useState("");

  useEffect(() => {
    loadWarehouses();
  }, []);

  // ================= GET ALL =================
  const loadWarehouses = () => {
    getWarehouses()
      .then((res) => setWarehouses(res.data.content || res.data))
      .catch(() => alert("Failed to load warehouses"));
  };

  // ================= SEARCH BY CODE =================
  const searchByCode = async () => {
    if (!searchCode.trim()) return loadWarehouses();
    try {
      const res = await getWarehouseByCode(searchCode);
      setWarehouses([res.data]);
    } catch {
      alert("Warehouse not found");
    }
  };

  // ================= SEARCH BY ID =================
  const searchById = async () => {
    if (!searchId.trim()) return loadWarehouses();
    try {
      const res = await getWarehouseById(searchId);
      setWarehouses([res.data]);
    } catch {
      alert("Warehouse not found with this ID");
    }
  };

  // ================= DELETE =================
  const remove = async (id) => {
    if (window.confirm("Delete warehouse?")) {
      try {
        await deleteWarehouse(id);
        loadWarehouses();
      } catch {
        alert("Only ADMIN can delete warehouses");
      }
    }
  };

  // ================= VIEW CAPACITY =================
  const viewCapacity = async (id) => {
    try {
      const res = await getWarehouseCapacity(id);
      alert(
        `Warehouse Capacity\n\n` +
          `Total Capacity: ${res.data.capacity}\n` +
          `Total Stock: ${res.data.totalStock}\n` +
          `Remaining Capacity: ${res.data.remainingCapacity}`
      );
    } catch {
      alert("Failed to fetch capacity");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🏭 Warehouses</h2>
        <p style={styles.subtitle}>
          Manage all warehouses in LogiChain
        </p>

        {/* 🔍 Search Section */}
        <div style={styles.searchBar}>
          <input
            style={styles.searchInput}
            placeholder="Search by Warehouse Code"
            value={searchCode}
            onChange={(e) => setSearchCode(e.target.value)}
          />
          <button style={styles.searchBtn} onClick={searchByCode}>
            Search Code
          </button>

          <input
            style={styles.searchInput}
            placeholder="Search by Warehouse ID"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
          />
          <button style={styles.searchBtn} onClick={searchById}>
            Search ID
          </button>

          <button style={styles.resetBtn} onClick={loadWarehouses}>
            Reset
          </button>
        </div>

        {/* 📦 Table */}
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>Code</th>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Location</th>
                <th style={styles.th}>Capacity</th>
                <th style={styles.th}>Created At</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {warehouses.length === 0 && (
                <tr>
                  <td colSpan="7" style={styles.empty}>
                    No warehouses found
                  </td>
                </tr>
              )}

              {warehouses.map((w) => (
                <tr key={w.id}>
                  <td style={styles.td}>{w.id}</td>
                  <td style={styles.td}>
                    <span style={styles.codeBadge}>{w.code}</span>
                  </td>
                  <td style={styles.td}>{w.name}</td>
                  <td style={styles.td}>{w.location}</td>
                  <td style={styles.td}>{w.capacity}</td>
                  <td style={styles.td}>
                    {new Date(w.createdAt).toLocaleString()}
                  </td>
                  <td style={styles.td}>
                    <button
                      style={styles.capacityBtn}
                      onClick={() => viewCapacity(w.id)}
                    >
                      Capacity
                    </button>
                    <Link
                      to={`/warehouses/edit/${w.id}`}
                      style={styles.editBtn}
                    >
                      Edit
                    </Link>
                    <button
                      style={styles.deleteBtn}
                      onClick={() => remove(w.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Link to="/warehouses/new" style={styles.createBtn}>
          ➕ Create Warehouse
        </Link>
      </div>
    </div>
  );
};

/* ===================== STYLES ===================== */

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#14b8a6",
    padding: "20px",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "20px",
    borderRadius: "10px",
    maxWidth: "1200px",
    margin: "0 auto",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  },
  title: { marginBottom: "5px" },
  subtitle: { marginBottom: "15px", color: "#555" },
  searchBar: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginBottom: "15px",
  },
  searchInput: {
    flex: "1",
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  searchBtn: {
    backgroundColor: "#14b8a6",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  resetBtn: {
    backgroundColor: "#64748b",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  tableWrapper: { overflowX: "auto" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: {
    textAlign: "left",
    padding: "12px 8px",
    borderBottom: "2px solid #e2e8f0",
    fontWeight: "bold",
  },
  td: {
    padding: "12px 8px",
    borderBottom: "1px solid #f1f5f9",
  },
  codeBadge: {
    backgroundColor: "#e0f2fe",
    color: "#0369a1",
    padding: "4px 8px",
    borderRadius: "12px",
    fontSize: "13px",
  },
  capacityBtn: {
    backgroundColor: "#0ea5e9",
    color: "#fff",
    border: "none",
    padding: "5px 8px",
    borderRadius: "4px",
    marginRight: "5px",
    cursor: "pointer",
  },
  editBtn: {
    backgroundColor: "#22c55e",
    color: "#fff",
    padding: "5px 8px",
    borderRadius: "4px",
    marginRight: "5px",
    textDecoration: "none",
  },
  deleteBtn: {
    backgroundColor: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "5px 8px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  createBtn: {
    display: "inline-block",
    marginTop: "15px",
    textDecoration: "none",
    backgroundColor: "#14b8a6",
    color: "#fff",
    padding: "10px 16px",
    borderRadius: "6px",
    fontWeight: "bold",
  },
  empty: {
    textAlign: "center",
    padding: "20px",
    color: "#777",
  },
};

export default WarehouseList;
