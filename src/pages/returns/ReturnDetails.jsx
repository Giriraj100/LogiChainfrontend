// src/pages/returns/ReturnDetails.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getReturnById } from "../../services/returnService";

const ReturnDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ret, setRet] = useState(null);

  useEffect(() => {
    getReturnById(id)
      .then((res) => setRet(res.data))
      .catch(() => alert("Return not found"));
  }, [id]);

  if (!ret) {
    return <p style={{ textAlign: "center" }}>Loading...</p>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Return Details</h2>

        <div style={styles.row}>
          <span>ID</span>
          <span>{ret.id}</span>
        </div>

        <div style={styles.row}>
          <span>Return Number</span>
          <span>{ret.returnNumber}</span>
        </div>

        <div style={styles.row}>
          <span>Order ID</span>
          <span>{ret.orderId}</span>
        </div>

        <div style={styles.row}>
          <span>Status</span>
          <span style={getStatusStyle(ret.returnStatus)}>
            {ret.returnStatus}
          </span>
        </div>

        <div style={styles.row}>
          <span>Reason</span>
          <span>{ret.reason}</span>
        </div>

        <div style={styles.row}>
          <span>Refund Amount</span>
          <span>₹ {Number(ret.refundAmount).toFixed(2)}</span>
        </div>

        <button
          style={styles.backBtn}
          onClick={() => navigate("/returns")}
        >
          ← Back to Returns
        </button>
      </div>
    </div>
  );
};

// 🎨 Status badge colors
const getStatusStyle = (status) => {
  const base = {
    padding: "4px 10px",
    borderRadius: "12px",
    color: "#fff",
    fontSize: "12px",
    fontWeight: "bold",
  };

  switch (status) {
    case "REQUESTED":
      return { ...base, backgroundColor: "#f59e0b" };
    case "APPROVED":
      return { ...base, backgroundColor: "#22c55e" };
    case "REJECTED":
      return { ...base, backgroundColor: "#ef4444" };
    case "RECEIVED":
      return { ...base, backgroundColor: "#3b82f6" };
    case "REFUNDED":
      return { ...base, backgroundColor: "#6366f1" };
    default:
      return base;
  }
};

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
    background: "#fff",
    padding: "25px",
    borderRadius: "10px",
    width: "100%",
    maxWidth: "450px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  title: {
    textAlign: "center",
    marginBottom: "10px",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    borderBottom: "1px solid #eee",
    paddingBottom: "6px",
    fontSize: "14px",
  },
  backBtn: {
    marginTop: "15px",
    padding: "10px",
    backgroundColor: "#14b8a6",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "15px",
  },
};

export default ReturnDetails;
