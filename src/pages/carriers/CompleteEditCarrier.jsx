// src/pages/carriers/EditCarrier.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getCarrierById,
  updateCarrier,
} from "../../services/carrierService";

const EditCarrier = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [carrier, setCarrier] = useState({
    carrierCode: "",
    carrierName: "",
    contactEmail: "",
  });

  useEffect(() => {
    loadCarrier();
  }, []);

  const loadCarrier = async () => {
    try {
      const res = await getCarrierById(id);
      setCarrier({
        carrierCode: res.data.carrierCode,
        carrierName: res.data.carrierName,
        contactEmail: res.data.contactEmail,
      });
    } catch {
      alert("Failed to load carrier");
    }
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      await updateCarrier(id, carrier);
      alert("Carrier updated successfully");
      navigate("/carriers");
    } catch {
      alert("Only ADMIN can update carrier");
    }
  };

  return (
    <form onSubmit={submit} style={styles.form}>
      <h2>Edit Carrier</h2>

      <input
        placeholder="Carrier Code"
        value={carrier.carrierCode}
        onChange={(e) =>
          setCarrier({ ...carrier, carrierCode: e.target.value })
        }
        required
      />

      <input
        placeholder="Carrier Name"
        value={carrier.carrierName}
        onChange={(e) =>
          setCarrier({ ...carrier, carrierName: e.target.value })
        }
        required
      />

      <input
        type="email"
        placeholder="Contact Email"
        value={carrier.contactEmail}
        onChange={(e) =>
          setCarrier({ ...carrier, contactEmail: e.target.value })
        }
        required
      />

      <button type="submit">Update Carrier</button>
    </form>
  );
};

const styles = {
  form: {
    maxWidth: "400px",
    margin: "20px auto",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
};

export default CompleteEditCarrier;
