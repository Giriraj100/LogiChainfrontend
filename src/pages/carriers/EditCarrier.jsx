import { useEffect, useState } from "react";
import { getCarrierById, updateCarrier } from "../../services/carrierService";
import { useParams, useNavigate } from "react-router-dom";

const EditCarrier = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [carrier, setCarrier] = useState({
    carrierCode: "",
    carrierName: "",
    contactEmail: "",
  });

  const [loading, setLoading] = useState(true);

  // ===== GET BY ID =====
  useEffect(() => {
    getCarrierById(id)
      .then((res) => {
        setCarrier({
          carrierCode: res.data.carrierCode,
          carrierName: res.data.carrierName,
          contactEmail: res.data.contactEmail,
        });
        setLoading(false);
      })
      .catch(() => {
        alert("Failed to load carrier");
        navigate("/carriers");
      });
  }, [id, navigate]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await updateCarrier(id, carrier);
      alert("Carrier updated successfully");
      navigate("/carriers");
    } catch {
      alert("Only ADMIN can update carriers");
    }
  };

  if (loading) {
    return (
      <div style={styles.loadingWrapper}>
        <p>Loading carrier details...</p>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Edit Carrier</h2>

        <form onSubmit={submit} style={styles.form}>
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
              Update Carrier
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

  loadingWrapper: {
    minHeight: "100vh",
    backgroundColor: "#14b8a6",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    fontSize: "16px",
  },

  actions: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
    gap: "10px",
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

export default EditCarrier;
