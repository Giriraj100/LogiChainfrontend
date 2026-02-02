import { useState } from "react";
import { createReturn } from "../../services/returnService";
import { useNavigate } from "react-router-dom";

const CreateReturn = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    orderId: "",
    returnNumber: "",
    reason: "",
    refundAmount: "",
  });

  const submit = async (e) => {
    e.preventDefault();

    try {
      await createReturn({
        orderId: Number(data.orderId),
        returnNumber: data.returnNumber,
        returnStatus: "REQUESTED", // 🔒 FIXED
        reason: data.reason,
        refundAmount: Number(data.refundAmount),
      });

      alert("Return created successfully");
      navigate("/returns");
    } catch (err) {
      alert("Only CUSTOMER can create return or invalid data");
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={submit} style={styles.card}>
        <h2 style={styles.title}>Create Return</h2>

        <input
          type="number"
          placeholder="Order ID"
          value={data.orderId}
          onChange={(e) =>
            setData({ ...data, orderId: e.target.value })
          }
          required
          style={styles.input}
        />

        <input
          placeholder="Return Number (e.g. RET-10001)"
          value={data.returnNumber}
          onChange={(e) =>
            setData({ ...data, returnNumber: e.target.value })
          }
          required
          style={styles.input}
        />

        <textarea
          placeholder="Reason for return"
          value={data.reason}
          onChange={(e) =>
            setData({ ...data, reason: e.target.value })
          }
          required
          style={styles.textarea}
        />

        <input
          type="number"
          step="0.01"
          placeholder="Refund Amount"
          value={data.refundAmount}
          onChange={(e) =>
            setData({ ...data, refundAmount: e.target.value })
          }
          required
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Submit Return
        </button>
      </form>
    </div>
  );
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
    borderRadius: "8px",
    width: "100%",
    maxWidth: "420px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  },
  title: {
    textAlign: "center",
    marginBottom: "10px",
  },
  input: {
    padding: "10px",
    fontSize: "14px",
  },
  textarea: {
    padding: "10px",
    fontSize: "14px",
    resize: "none",
    minHeight: "80px",
  },
  button: {
    backgroundColor: "#14b8a6",
    color: "#fff",
    padding: "10px",
    border: "none",
    cursor: "pointer",
    borderRadius: "5px",
    fontSize: "16px",
  },
};

export default CreateReturn;
