import { useEffect, useState } from "react";
import { getInventoryTransactionById } from "../../services/inventoryTransactionService";
import { useParams, useNavigate } from "react-router-dom";

const InventoryTransactionDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [tx, setTx] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getInventoryTransactionById(id)
      .then((res) => {
        setTx(res.data);
        setLoading(false);
      })
      .catch(() => {
        alert("Transaction not found");
        navigate("/inventory-transactions");
      });
  }, [id, navigate]);

  if (loading) {
    return (
      <div style={styles.loading}>
        Loading transaction details...
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Inventory Transaction Details</h2>

        <div style={styles.row}>
          <span>ID</span>
          <span>{tx.id}</span>
        </div>

        <div style={styles.row}>
          <span>Inventory ID</span>
          <span>{tx.inventoryId}</span>
        </div>

        <div style={styles.row}>
          <span>Transaction Type</span>
          <span
            style={{
              ...styles.badge,
              backgroundColor:
                tx.transactionType === "STOCK_IN"
                  ? "#dcfce7"
                  : "#fee2e2",
              color:
                tx.transactionType === "STOCK_IN"
                  ? "#166534"
                  : "#991b1b",
            }}
          >
            {tx.transactionType}
          </span>
        </div>

        <div style={styles.row}>
          <span>Quantity Changed</span>
          <span style={styles.qty}>{tx.quantityChanged}</span>
        </div>

        <div style={styles.row}>
          <span>Reference ID</span>
          <span>{tx.referenceId ?? "N/A"}</span>
        </div>

        <div style={styles.row}>
          <span>Timestamp</span>
          <span>
            {new Date(tx.timestamp).toLocaleString()}
          </span>
        </div>

        <button
          style={styles.backBtn}
          onClick={() => navigate("/inventory-transactions")}
        >
          Back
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
    maxWidth: "460px",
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
    padding: "8px 0",
    borderBottom: "1px solid #e5e7eb",
    fontSize: "14px",
  },

  badge: {
    padding: "4px 10px",
    borderRadius: "12px",
    fontSize: "12px",
    fontWeight: "600",
  },

  qty: {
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

export default InventoryTransactionDetails;
