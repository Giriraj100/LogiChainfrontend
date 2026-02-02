import { useState } from "react";
import {
  getInventoryTransactions,
  getTransactionsByReferenceId,
  deleteInventoryTransaction,
} from "../../services/inventoryTransactionService";
import { Link } from "react-router-dom";

const InventoryTransactionList = () => {
  const [inventoryId, setInventoryId] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [transactions, setTransactions] = useState([]);

  const loadByInventory = async () => {
    if (!inventoryId) return alert("Enter Inventory ID");
    try {
      const res = await getInventoryTransactions(inventoryId);
      setTransactions(res.data.content || res.data);
    } catch {
      alert("Failed to load transactions");
    }
  };

  const loadByReference = async () => {
    if (!referenceId) return alert("Enter Reference ID");
    try {
      const res = await getTransactionsByReferenceId(referenceId);
      setTransactions(res.data);
    } catch {
      alert("Failed to load by reference");
    }
  };

  const remove = async (id) => {
    if (window.confirm("Delete transaction?")) {
      try {
        await deleteInventoryTransaction(id);
        setTransactions(transactions.filter((t) => t.id !== id));
      } catch {
        alert("Not authorized");
      }
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* ===== Header ===== */}
        <h2>Inventory Transactions</h2>

        {/* ===== Filters ===== */}
        <div style={styles.filters}>
          <input
            style={styles.input}
            placeholder="Inventory ID"
            value={inventoryId}
            onChange={(e) => setInventoryId(e.target.value)}
          />
          <button style={styles.filterBtn} onClick={loadByInventory}>
            Load
          </button>

          <input
            style={styles.input}
            placeholder="Reference ID"
            value={referenceId}
            onChange={(e) => setReferenceId(e.target.value)}
          />
          <button style={styles.searchBtn} onClick={loadByReference}>
            Search
          </button>
        </div>

        {/* ===== Table ===== */}
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={{ width: "70px", textAlign: "center" }}>ID</th>
                <th style={{ width: "140px", textAlign: "center" }}>
                  Inventory ID
                </th>
                <th style={{ width: "160px", textAlign: "center" }}>
                  Type
                </th>
                <th style={{ width: "160px", textAlign: "center" }}>
                  Quantity
                </th>
                <th style={{ width: "160px", textAlign: "center" }}>
                  Reference ID
                </th>
                <th style={{ width: "220px", textAlign: "center" }}>
                  Timestamp
                </th>
                <th style={{ width: "180px", textAlign: "center" }}>
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {transactions.length === 0 && (
                <tr>
                  <td colSpan="7" style={styles.noData}>
                    No transactions found
                  </td>
                </tr>
              )}

              {transactions.map((t) => (
                <tr key={t.id}>
                  <td style={styles.center}>{t.id}</td>
                  <td style={styles.center}>{t.inventoryId}</td>

                  <td style={styles.center}>
                    <span
                      style={{
                        ...styles.badge,
                        backgroundColor:
                          t.transactionType === "STOCK_IN"
                            ? "#dcfce7"
                            : "#fee2e2",
                        color:
                          t.transactionType === "STOCK_IN"
                            ? "#166534"
                            : "#991b1b",
                      }}
                    >
                      {t.transactionType}
                    </span>
                  </td>

                  <td style={styles.center}>
                    <span style={styles.qty}>{t.quantityChanged}</span>
                  </td>

                  <td style={styles.center}>
                    {t.referenceId ?? "N/A"}
                  </td>

                  <td style={styles.center}>
                    {t.timestamp
                      ? new Date(t.timestamp).toLocaleString()
                      : "N/A"}
                  </td>

                  <td style={styles.center}>
                    <div style={styles.actionGroup}>
                      <Link
                        to={`/inventory-transactions/${t.id}`}
                        style={styles.viewBtn}
                      >
                        View
                      </Link>

                      <button
                        style={styles.deleteBtn}
                        onClick={() => remove(t.id)}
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

  filters: {
    marginTop: "15px",
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
  },

  input: {
    padding: "8px",
    minWidth: "180px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },

  filterBtn: {
    backgroundColor: "#0d9488",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "5px",
    cursor: "pointer",
  },

  searchBtn: {
    backgroundColor: "#3b82f6",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "5px",
    cursor: "pointer",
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

  badge: {
    padding: "4px 12px",
    borderRadius: "12px",
    fontSize: "12px",
    fontWeight: "600",
  },

  qty: {
    fontWeight: "600",
  },

  actionGroup: {
    display: "flex",
    justifyContent: "center",
    gap: "8px",
  },

  viewBtn: {
    textDecoration: "none",
    backgroundColor: "#14b8a6",
    color: "white",
    padding: "6px 12px",
    borderRadius: "5px",
    fontSize: "13px",
  },

  deleteBtn: {
    backgroundColor: "#ef4444",
    border: "none",
    color: "white",
    padding: "6px 12px",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "13px",
  },
};

export default InventoryTransactionList;
