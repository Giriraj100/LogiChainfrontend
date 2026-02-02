// import { useEffect, useState } from "react";
// import { getAllOrders, deleteOrder } from "../../services/orderService";
// import { Link } from "react-router-dom";

// const OrderList = () => {
//   const [orders, setOrders] = useState([]);

//   useEffect(() => {
//     loadOrders();
//   }, []);

//   const loadOrders = () => {
//     getAllOrders()
//       .then((res) => setOrders(res.data))
//       .catch(() => alert("Failed to load orders"));
//   };

//   const handleDelete = (id) => {
//     if (window.confirm("Delete order?")) {
//       deleteOrder(id)
//         .then(loadOrders)
//         .catch(() => alert("Not authorized to delete"));
//     }
//   };

//   return (
//     <div style={styles.page}>
//       <div style={styles.card}>
//         {/* ===== Header ===== */}
//         <div style={styles.header}>
//           <h2>Orders</h2>
//           <Link to="/orders/new" style={styles.addBtn}>
//             + Create Order
//           </Link>
//         </div>

//         {/* ===== Table ===== */}
//         <div style={styles.tableWrapper}>
//           <table style={styles.table}>
//             <thead>
//               <tr>
//                 <th style={{ width: "80px", textAlign: "center" }}>ID</th>
//                 <th style={{ width: "160px", textAlign: "center" }}>
//                   Status
//                 </th>
//                 <th style={{ width: "220px", textAlign: "center" }}>
//                   Order Date
//                 </th>
//                 <th style={{ width: "160px", textAlign: "center" }}>
//                   Customer ID
//                 </th>
//                 <th style={{ width: "240px", textAlign: "center" }}>
//                   Actions
//                 </th>
//               </tr>
//             </thead>

//             <tbody>
//               {orders.length === 0 && (
//                 <tr>
//                   <td colSpan="5" style={styles.noData}>
//                     No orders found
//                   </td>
//                 </tr>
//               )}

//               {orders.map((o) => (
//                 <tr key={o.id}>
//                   <td style={styles.center}>{o.id}</td>

//                   <td style={styles.center}>
//                     <span
//                       style={{
//                         ...styles.statusBadge,
//                         backgroundColor:
//                           o.orderStatus === "DELIVERED"
//                             ? "#dcfce7"
//                             : o.orderStatus === "CANCELLED"
//                             ? "#fee2e2"
//                             : "#e0f2fe",
//                         color:
//                           o.orderStatus === "DELIVERED"
//                             ? "#166534"
//                             : o.orderStatus === "CANCELLED"
//                             ? "#991b1b"
//                             : "#075985",
//                       }}
//                     >
//                       {o.orderStatus}
//                     </span>
//                   </td>

//                   <td style={styles.center}>
//                     {o.orderDate
//                       ? new Date(o.orderDate).toLocaleString()
//                       : "N/A"}
//                   </td>

//                   <td style={styles.center}>{o.customerId}</td>

//                   <td style={styles.center}>
//                     <div style={styles.actionGroup}>
//                       <Link
//                         to={`/orders/edit/${o.id}`}
//                         style={styles.editBtn}
//                       >
//                         Edit
//                       </Link>

//                       <button
//                         style={styles.deleteBtn}
//                         onClick={() => handleDelete(o.id)}
//                       >
//                         Delete
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// /* ================= STYLES ================= */

// const styles = {
//   page: {
//     minHeight: "100vh",
//     backgroundColor: "#14b8a6",
//     padding: "30px 15px",
//     display: "flex",
//     justifyContent: "center",
//   },

//   card: {
//     backgroundColor: "#fff",
//     width: "100%",
//     maxWidth: "1150px",
//     borderRadius: "10px",
//     padding: "20px",
//     boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
//   },

//   header: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     flexWrap: "wrap",
//     gap: "10px",
//   },

//   addBtn: {
//     textDecoration: "none",
//     backgroundColor: "#14b8a6",
//     color: "white",
//     padding: "8px 14px",
//     borderRadius: "6px",
//     fontSize: "14px",
//   },

//   tableWrapper: {
//     marginTop: "20px",
//     overflowX: "auto",
//   },

//   table: {
//     width: "100%",
//     borderCollapse: "collapse",
//     tableLayout: "fixed",
//   },

//   center: {
//     textAlign: "center",
//     padding: "10px",
//   },

//   noData: {
//     textAlign: "center",
//     padding: "20px",
//     color: "#777",
//   },

//   statusBadge: {
//     padding: "4px 12px",
//     borderRadius: "12px",
//     fontSize: "12px",
//     fontWeight: "600",
//     display: "inline-block",
//     minWidth: "90px",
//   },

//   actionGroup: {
//     display: "flex",
//     justifyContent: "center",
//     gap: "8px",
//   },

//   editBtn: {
//     textDecoration: "none",
//     backgroundColor: "#f59e0b",
//     color: "white",
//     padding: "6px 12px",
//     borderRadius: "5px",
//     fontSize: "13px",
//   },

//   deleteBtn: {
//     backgroundColor: "#ef4444",
//     border: "none",
//     color: "white",
//     padding: "6px 12px",
//     borderRadius: "5px",
//     cursor: "pointer",
//     fontSize: "13px",
//   },
// };

// export default OrderList;

import { useEffect, useState } from "react";
import {
  getAllOrders,
  deleteOrder,
  getOrderById,
  getOrdersByCustomer,
} from "../../services/orderService";
import { Link } from "react-router-dom";

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [orderIdSearch, setOrderIdSearch] = useState("");
  const [customerIdSearch, setCustomerIdSearch] = useState("");

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    getAllOrders()
      .then((res) => setOrders(res.data))
      .catch(() => alert("Failed to load orders"));
  };

  /* ================= SEARCH BY ORDER ID ================= */
  const handleSearchByOrderId = () => {
    if (!orderIdSearch) return alert("Enter Order ID");

    getOrderById(orderIdSearch)
      .then((res) => {
        setOrders([res.data]); // single order → convert to array
      })
      .catch(() => alert("Order not found"));
  };

  /* ================= SEARCH BY CUSTOMER ID ================= */
  const handleSearchByCustomerId = () => {
    if (!customerIdSearch) return alert("Enter Customer ID");

    getOrdersByCustomer(customerIdSearch)
      .then((res) => setOrders(res.data))
      .catch(() => alert("No orders found for this customer"));
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete order?")) {
      deleteOrder(id)
        .then(loadOrders)
        .catch(() => alert("Not authorized to delete"));
    }
  };

  const resetFilters = () => {
    setOrderIdSearch("");
    setCustomerIdSearch("");
    loadOrders();
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* ===== Header ===== */}
        <div style={styles.header}>
          <h2>Orders</h2>
          <Link to="/orders/new" style={styles.addBtn}>
            + Create Order
          </Link>
        </div>

        {/* ===== SEARCH BARS ===== */}
        <div style={styles.searchContainer}>
          <input
            type="number"
            placeholder="Search by Order ID"
            value={orderIdSearch}
            onChange={(e) => setOrderIdSearch(e.target.value)}
            style={styles.input}
          />
          <button style={styles.searchBtn} onClick={handleSearchByOrderId}>
            Search Order
          </button>

          <input
            type="number"
            placeholder="Search by Customer ID"
            value={customerIdSearch}
            onChange={(e) => setCustomerIdSearch(e.target.value)}
            style={styles.input}
          />
          <button
            style={styles.searchBtn}
            onClick={handleSearchByCustomerId}
          >
            Search Customer Orders
          </button>

          <button style={styles.resetBtn} onClick={resetFilters}>
            Reset
          </button>
        </div>

        {/* ===== Table ===== */}
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={{ width: "80px", textAlign: "center" }}>ID</th>
                <th style={{ width: "160px", textAlign: "center" }}>
                  Status
                </th>
                <th style={{ width: "220px", textAlign: "center" }}>
                  Order Date
                </th>
                <th style={{ width: "160px", textAlign: "center" }}>
                  Customer ID
                </th>
                <th style={{ width: "240px", textAlign: "center" }}>
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {orders.length === 0 && (
                <tr>
                  <td colSpan="5" style={styles.noData}>
                    No orders found
                  </td>
                </tr>
              )}

              {orders.map((o) => (
                <tr key={o.id}>
                  <td style={styles.center}>{o.id}</td>

                  <td style={styles.center}>
                    <span
                      style={{
                        ...styles.statusBadge,
                        backgroundColor:
                          o.orderStatus === "DELIVERED"
                            ? "#dcfce7"
                            : o.orderStatus === "CANCELLED"
                            ? "#fee2e2"
                            : "#e0f2fe",
                        color:
                          o.orderStatus === "DELIVERED"
                            ? "#166534"
                            : o.orderStatus === "CANCELLED"
                            ? "#991b1b"
                            : "#075985",
                      }}
                    >
                      {o.orderStatus}
                    </span>
                  </td>

                  <td style={styles.center}>
                    {o.orderDate
                      ? new Date(o.orderDate).toLocaleString()
                      : "N/A"}
                  </td>

                  <td style={styles.center}>{o.customerId}</td>

                  <td style={styles.center}>
                    <div style={styles.actionGroup}>
                      <Link
                        to={`/orders/edit/${o.id}`}
                        style={styles.editBtn}
                      >
                        Edit
                      </Link>

                      <button
                        style={styles.deleteBtn}
                        onClick={() => handleDelete(o.id)}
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
    maxWidth: "1150px",
    borderRadius: "10px",
    padding: "20px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "10px",
  },

  addBtn: {
    textDecoration: "none",
    backgroundColor: "#14b8a6",
    color: "white",
    padding: "8px 14px",
    borderRadius: "6px",
    fontSize: "14px",
  },

  searchContainer: {
    marginTop: "15px",
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    alignItems: "center",
  },

  input: {
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },

  searchBtn: {
    backgroundColor: "#3b82f6",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "5px",
    cursor: "pointer",
  },

  resetBtn: {
    backgroundColor: "#6b7280",
    color: "white",
    border: "none",
    padding: "8px 12px",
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

  statusBadge: {
    padding: "4px 12px",
    borderRadius: "12px",
    fontSize: "12px",
    fontWeight: "600",
    display: "inline-block",
    minWidth: "90px",
  },

  actionGroup: {
    display: "flex",
    justifyContent: "center",
    gap: "8px",
  },

  editBtn: {
    textDecoration: "none",
    backgroundColor: "#f59e0b",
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

export default OrderList;
