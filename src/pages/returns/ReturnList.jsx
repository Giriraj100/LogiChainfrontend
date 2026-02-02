// src/pages/returns/ReturnList.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getReturns,
  getReturnById,
  deleteReturn,
} from "../../services/returnService";

const ReturnList = () => {
  const [returns, setReturns] = useState([]);
  const [searchId, setSearchId] = useState("");

  const loadReturns = () => {
    getReturns()
      .then((res) => setReturns(res.data || []))
      .catch(() => alert("Failed to load returns"));
  };

  useEffect(() => {
    loadReturns();
  }, []);

  // ✅ SEARCH BY ID USING getReturnById
  const searchById = async () => {
    if (!searchId) {
      loadReturns();
      return;
    }

    try {
      const res = await getReturnById(searchId);
      setReturns([res.data]); // show only searched result
    } catch {
      alert("Return not found");
      setReturns([]);
    }
  };

  const remove = async (id) => {
    if (window.confirm("Delete return?")) {
      try {
        await deleteReturn(id);
        loadReturns();
      } catch {
        alert("Only ADMIN / WAREHOUSE_MANAGER can delete");
      }
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2>📦 Returns</h2>

        {/* 🔍 SEARCH BAR */}
        <div style={styles.searchBox}>
          <input
            type="number"
            placeholder="Enter Return ID..."
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            style={styles.input}
          />
          <button style={styles.searchBtn} onClick={searchById}>
            Search
          </button>
          <button style={styles.resetBtn} onClick={loadReturns}>
            Reset
          </button>
        </div>

        {returns.length === 0 ? (
          <p>No returns found</p>
        ) : (
          <div style={styles.tableWrap}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>ID</th>
                  <th style={styles.th}>Return No</th>
                  <th style={styles.th}>Order ID</th>
                  <th style={styles.th}>Status</th>
                  <th style={styles.th}>Reason</th>
                  <th style={styles.th}>Refund</th>
                  <th style={styles.th}>Actions</th>
                </tr>
              </thead>

              <tbody>
                {returns.map((r) => (
                  <tr key={r.id}>
                    <td style={styles.td}>{r.id}</td>
                    <td style={styles.td}>{r.returnNumber}</td>
                    <td style={styles.td}>{r.orderId}</td>

                    <td style={styles.td}>
                      <span
                        style={{
                          ...styles.badge,
                          background:
                            r.returnStatus === "APPROVED"
                              ? "#dcfce7"
                              : r.returnStatus === "PENDING"
                              ? "#fef9c3"
                              : "#fee2e2",
                          color:
                            r.returnStatus === "APPROVED"
                              ? "#166534"
                              : r.returnStatus === "PENDING"
                              ? "#854d0e"
                              : "#991b1b",
                        }}
                      >
                        {r.returnStatus}
                      </span>
                    </td>

                    <td style={styles.td}>{r.reason}</td>

                    <td style={styles.td}>
                      ₹ {Number(r.refundAmount || 0).toFixed(2)}
                    </td>

                    <td style={styles.td}>
                      <Link to={`/returns/${r.id}`}>
                        <button style={styles.viewBtn}>View</button>
                      </Link>

                      <Link to={`/returns/edit/${r.id}`}>
                        <button style={styles.editBtn}>Edit</button>
                      </Link>

                      <button
                        style={styles.deleteBtn}
                        onClick={() => remove(r.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <br />
        <Link to="/returns/new" style={styles.createLink}>
          ➕ Create Return
        </Link>
      </div>
    </div>
  );
};

export default ReturnList;

/* ================= STYLES ================= */

const styles = {
  page: {
    background: "#14b8a6",
    minHeight: "100vh",
    padding: "20px",
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "8px",
    maxWidth: "1200px",
    margin: "auto",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
  },

  searchBox: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "15px",
  },

  input: {
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    width: "200px",
  },

  searchBtn: {
    padding: "8px 12px",
    background: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  resetBtn: {
    padding: "8px 12px",
    background: "#6b7280",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  tableWrap: {
    overflowX: "auto",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "15px",
  },

  th: {
    textAlign: "left",
    padding: "12px 8px",
    borderBottom: "2px solid #ddd",
    backgroundColor: "#f8fafc",
  },

  td: {
    padding: "12px 8px",
    borderBottom: "1px solid #eee",
  },

  badge: {
    padding: "4px 10px",
    borderRadius: "15px",
    fontSize: "12px",
    fontWeight: "bold",
  },

  viewBtn: {
    marginRight: "5px",
    padding: "6px 10px",
    background: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },

  editBtn: {
    marginRight: "5px",
    padding: "6px 10px",
    background: "#0ea5e9",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },

  deleteBtn: {
    padding: "6px 10px",
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },

  createLink: {
    textDecoration: "none",
    fontWeight: "bold",
    color: "#14b8a6",
  },
};
