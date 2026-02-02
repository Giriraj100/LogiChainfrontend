import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getCarriers,
  getCarrierByCode,
  deleteCarrier,
  toggleCarrierStatus,
} from "../../services/carrierService";

const CarrierList = () => {
  const [carriers, setCarriers] = useState([]);
  const [searchCode, setSearchCode] = useState("");

  useEffect(() => {
    loadCarriers();
  }, []);

  const loadCarriers = () => {
    getCarriers()
      .then((res) => setCarriers(res.data.content || res.data))
      .catch(() => alert("Failed to load carriers"));
  };

  const searchByCode = async () => {
    if (!searchCode) return loadCarriers();

    try {
      const res = await getCarrierByCode(searchCode);
      setCarriers([res.data]);
    } catch {
      alert("Carrier not found");
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete carrier?")) {
      deleteCarrier(id)
        .then(() => loadCarriers())
        .catch(() => alert("Only ADMIN can delete"));
    }
  };

  const toggleStatus = (carrier) => {
    toggleCarrierStatus(carrier.id, !carrier.isActive)
      .then(() => loadCarriers())
      .catch(() => alert("Only ADMIN can change status"));
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.heading}>🚚 Carrier Management</h2>

        {/* Search Section */}
        <div style={styles.searchContainer}>
          <input
            style={styles.input}
            placeholder="Search by Carrier Code..."
            value={searchCode}
            onChange={(e) => setSearchCode(e.target.value)}
          />
          <button style={styles.primaryBtn} onClick={searchByCode}>
            Search
          </button>
          <button style={styles.secondaryBtn} onClick={loadCarriers}>
            Reset
          </button>
        </div>

        {/* Table */}
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                {/* Applied styles.th here */}
                <th style={styles.th}>ID</th>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Code</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {carriers.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ ...styles.td, textAlign: "center" }}>
                    No carriers found
                  </td>
                </tr>
              ) : (
                carriers.map((c) => (
                  <tr key={c.id}>
                    {/* Applied styles.td here */}
                    <td style={styles.td}>{c.id}</td>
                    <td style={styles.td}>{c.carrierName}</td>
                    <td style={styles.td}>{c.carrierCode}</td>
                    <td style={styles.td}>{c.contactEmail}</td>
                    <td style={styles.td}>
                      <span
                        style={{
                          ...styles.badge,
                          backgroundColor: c.isActive ? "#d4edda" : "#f8d7da",
                          color: c.isActive ? "#155724" : "#721c24",
                        }}
                      >
                        {c.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td style={styles.td}>
                      <button
                        style={styles.toggleBtn}
                        onClick={() => toggleStatus(c)}
                      >
                        {c.isActive ? "Deactivate" : "Activate"}
                      </button>

                      <Link to={`/carriers/edit/${c.id}`}>
                        <button style={styles.editBtn}>Edit</button>
                      </Link>

                      <button
                        style={styles.deleteBtn}
                        onClick={() => handleDelete(c.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Create Button */}
        <div style={styles.footer}>
          <Link to="/carriers/new">
            <button style={styles.createBtn}>➕ Create Carrier</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CarrierList;

/* ================== STYLES ================== */

const styles = {
  page: {
    padding: "20px",
    backgroundColor: "#f4f6f9",
    minHeight: "100vh",
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
  },
  searchContainer: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    width: "250px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  primaryBtn: {
    padding: "10px 15px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  secondaryBtn: {
    padding: "10px 15px",
    background: "#6c757d",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  tableWrapper: {
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  /* --- NEW STYLES ADDED HERE --- */
  th: {
    textAlign: "left", // Force header text to left
    padding: "12px",
    borderBottom: "2px solid #dee2e6",
    color: "#495057",
    fontWeight: "bold",
  },
  td: {
    textAlign: "left", // Force data text to left
    padding: "12px",
    borderBottom: "1px solid #dee2e6",
    verticalAlign: "middle",
  },
  /* ---------------------------- */
  badge: {
    padding: "5px 10px",
    borderRadius: "15px",
    fontSize: "12px",
    fontWeight: "bold",
  },
  toggleBtn: {
    marginRight: "5px",
    padding: "6px 10px",
    borderRadius: "5px",
    border: "none",
    cursor: "pointer",
    background: "#ffc107",
  },
  editBtn: {
    marginRight: "5px",
    padding: "6px 10px",
    borderRadius: "5px",
    border: "none",
    cursor: "pointer",
    background: "#17a2b8",
    color: "#fff",
  },
  deleteBtn: {
    padding: "6px 10px",
    borderRadius: "5px",
    border: "none",
    cursor: "pointer",
    background: "#dc3545",
    color: "#fff",
  },
  footer: {
    marginTop: "20px",
    textAlign: "center",
  },
  createBtn: {
    padding: "12px 20px",
    background: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};