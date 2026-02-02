import { useState } from "react";
import { createOrder } from "../../services/orderService";
import { useNavigate } from "react-router-dom";

const CreateOrder = () => {
  const navigate = useNavigate();

  const [order, setOrder] = useState({
    orderNumber: "",
    customerId: "",
    orderStatus: "PLACED",
    paymentStatus: "PENDING",
    totalAmount: "",
    shippingAddress: "",
    billingAddress: "",
  });
  



  const handleChange = (e) => {
    setOrder({
      ...order,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      await createOrder({
        ...order,
        customerId: Number(order.customerId),
        totalAmount: Number(order.totalAmount),
      });
      alert("Order placed successfully");
      navigate("/orders");
    } catch {
      alert("Failed to place order. Check inputs or role.");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Order</h2>

        <form onSubmit={submit} style={styles.form}>
          <div style={styles.field}>
            <label>Order Number</label>
            <input
              name="orderNumber"
              value={order.orderNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div style={styles.field}>
            <label>Customer ID</label>
            <input
              name="customerId"
              type="number"
              value={order.customerId}
              onChange={handleChange}
              required
            />
          </div>

          <div style={styles.row}>
            <div style={styles.field}>
              <label>Order Status</label>
              <select
                name="orderStatus"
                value={order.orderStatus}
                onChange={handleChange}
              >
   
                <option value="PENDING">PENDING</option>
                <option value="CONFIRMED">CONFIRMED</option>
                <option value="PROCESSING">PROCESSING</option>
                <option value="SHIPPED">SHIPPED</option>
                <option value=" DELIVERED">DELIVERED</option>
                <option value="CANCELLED">CANCELLED</option>
              </select>
            </div>

 
            <div style={styles.field}>
              <label>Payment Status</label>
              <select
                name="paymentStatus"
                value={order.paymentStatus}
                onChange={handleChange}
              >
                <option value="PENDING">PENDING</option>
                <option value="PAID">PAID</option>
                <option value="FAILED">FAILED</option>
                <option value="REFUNDED">REFUNDED</option>
              </select>
            </div>
          </div>

          <div style={styles.field}>
            <label>Total Amount</label>
            <input
              name="totalAmount"
              type="number"
              step="0.01"
              value={order.totalAmount}
              onChange={handleChange}
              required
            />
          </div>

          <div style={styles.field}>
            <label>Shipping Address</label>
            <textarea
              name="shippingAddress"
              value={order.shippingAddress}
              onChange={handleChange}
              required
            />
          </div>

          <div style={styles.field}>
            <label>Billing Address</label>
            <textarea
              name="billingAddress"
              value={order.billingAddress}
              onChange={handleChange}
              required
            />
          </div>

          <div style={styles.actions}>
            <button type="submit" style={styles.saveBtn}>
              Place Order
            </button>

            <button
              type="button"
              style={styles.cancelBtn}
              onClick={() => navigate("/orders")}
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
    maxWidth: "520px",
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

  row: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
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

export default CreateOrder;
