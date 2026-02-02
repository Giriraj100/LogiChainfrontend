import { useState } from "react";
import { createCarrier } from "../../services/carrierService";
import { useNavigate } from "react-router-dom";

const CreateCarrier = () => {
  const navigate = useNavigate();

  const [carrier, setCarrier] = useState({
    carrierName: "",
    carrierCode: "",
    contactEmail: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await createCarrier(carrier);
      alert("Carrier created successfully");
      navigate("/carriers");
    } catch {
      alert("Only ADMIN can create carriers");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Carrier</h2>

        <form onSubmit={submit} style={styles.form}>
          <div style={styles.field}>
            <label>Carrier Name</label>
            <input
              value={carrier.carrierName}
              onChange={(e) =>
                setCarrier({ ...carrier, carrierName: e.target.value })
              }
              required
            />
          </div>

          <div style={styles.field}>
            <label>Carrier Code</label>
            <input
              value={carrier.carrierCode}
              onChange={(e) =>
                setCarrier({ ...carrier, carrierCode: e.target.value })
              }
              required
            />
          </div>

          <div style={styles.field}>
            <label>Contact Email</label>
            <input
              type="email"
              value={carrier.contactEmail}
              onChange={(e) =>
                setCarrier({ ...carrier, contactEmail: e.target.value })
              }
              required
            />
          </div>

          <div style={styles.actions}>
            <button type="submit" style={styles.saveBtn}>
              Create Carrier
            </button>

            <button
              type="button"
              style={styles.cancelBtn}
              onClick={() => navigate("/carriers")}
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
    maxWidth: "420px",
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
    backgroundColor: "#14b8a6",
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

export default CreateCarrier;
