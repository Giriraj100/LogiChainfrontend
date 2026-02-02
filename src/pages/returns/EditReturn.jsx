// src/pages/returns/EditReturn.jsx
import { useEffect, useState } from "react";
import { getReturnById, updateReturn } from "../../services/returnService";
import { useParams, useNavigate } from "react-router-dom";

const EditReturn = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [ret, setRet] = useState({
    orderId: "",
    returnStatus: "REQUESTED",
    reason: "",
    refundAmount: "",
  });

  // ================= GET BY ID =================
  useEffect(() => {
    getReturnById(id)
      .then((res) => {
        const data = res.data;
        setRet({
          orderId: data.orderId,          // ✅ IMPORTANT
          returnStatus: data.returnStatus,
          reason: data.reason,
          refundAmount: data.refundAmount,
        });
      })
      .catch(() => alert("Return not found"));
  }, [id]);

  // ================= UPDATE =================
  const submit = async (e) => {
    e.preventDefault();

    try {
      await updateReturn(id, {
        orderId: ret.orderId,               // ✅ MUST SEND
        returnStatus: ret.returnStatus,
        reason: ret.reason,
        refundAmount: Number(ret.refundAmount),
      });

      alert("Return updated successfully");
      navigate("/returns");
    } catch (err) {
      console.error(err);
      alert("Update failed. Please try again.");
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={submit} style={styles.card}>
        <h2 style={styles.title}>Edit Return</h2>

        {/* Order ID (READ ONLY) */}
        <label style={styles.label}>Order ID</label>
        <input
          type="number"
          value={ret.orderId}
          disabled
          style={{ ...styles.input, backgroundColor: "#f3f4f6" }}
        />

        {/* Status */}
        <label style={styles.label}>Return Status</label>
        <select
          value={ret.returnStatus}
          onChange={(e) =>
            setRet({ ...ret, returnStatus: e.target.value })
          }
          style={styles.input}
          required
        >
          <option value="REQUESTED">REQUESTED</option>
          <option value="APPROVED">APPROVED</option>
          <option value="REJECTED">REJECTED</option>
          <option value="RECEIVED">RECEIVED</option>
          <option value="REFUNDED">REFUNDED</option>
        </select>

        {/* Reason */}
        <label style={styles.label}>Reason</label>
        <input
          value={ret.reason}
          onChange={(e) =>
            setRet({ ...ret, reason: e.target.value })
          }
          style={styles.input}
          required
        />

        {/* Refund Amount */}
        <label style={styles.label}>Refund Amount</label>
        <input
          type="number"
          step="0.01"
          value={ret.refundAmount}
          onChange={(e) =>
            setRet({ ...ret, refundAmount: e.target.value })
          }
          style={styles.input}
          required
        />

        {/* Actions */}
        <div style={styles.actions}>
          <button type="submit" style={styles.updateBtn}>
            Update Return
          </button>
          <button
            type="button"
            style={styles.cancelBtn}
            onClick={() => navigate("/returns")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

// ================= STYLES =================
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
    maxWidth: "420px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  title: {
    textAlign: "center",
    marginBottom: "10px",
  },
  label: {
    fontSize: "14px",
    fontWeight: "bold",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    fontSize: "14px",
  },
  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "15px",
  },
  updateBtn: {
    flex: 1,
    padding: "10px",
    backgroundColor: "#14b8a6",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  cancelBtn: {
    flex: 1,
    padding: "10px",
    backgroundColor: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default EditReturn;
