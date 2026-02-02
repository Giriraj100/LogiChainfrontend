import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const Navbar = () => {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  if (!token) return null;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      {/* ===== Logo ===== */}
      <div style={styles.logo}>LogiChain</div>

      {/* ===== Hamburger (Mobile) ===== */}
      <div style={styles.hamburger} onClick={() => setOpen(!open)}>
        ☰
      </div>

      {/* ===== Links ===== */}
      <div style={{ ...styles.links, ...(open ? styles.linksOpen : {}) }}>
        <NavItem to="/dashboard" label="Dashboard" />
        <NavItem to="/orders" label="Orders" />
        <NavItem to="/orders/new" label="Create Order" />

        <NavItem to="/shipments" label="Shipments" />
        <NavItem to="/track" label="Track Shipment" />

        <NavItem to="/inventory" label="Inventory" />
        <NavItem to="/inventory-transactions" label="Inventory Logs" />

        <NavItem to="/products" label="Products" />
        <NavItem to="/products/new" label="Add Product" />

        <NavItem to="/warehouses" label="Warehouses" />
        <NavItem to="/warehouses/new" label="Add Warehouse" />

        <NavItem to="/carriers" label="Carriers" />

        <NavItem to="/returns" label="Returns" />
        <NavItem to="/returns/new" label="Create Return" />

        <button onClick={handleLogout} style={styles.logout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

/* ===== Reusable Nav Item ===== */
const NavItem = ({ to, label }) => (
  <Link to={to} style={styles.link}>
    {label}
  </Link>
);

/* ================= STYLES ================= */

const styles = {
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 1000,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 20px",
    backgroundColor: "#14b8a6", // same theme as Register
    color: "#fff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
  },

  logo: {
    fontSize: "22px",
    fontWeight: "bold",
    letterSpacing: "1px",
  },

  hamburger: {
    display: "none",
    fontSize: "24px",
    cursor: "pointer",
  },

  links: {
    display: "flex",
    gap: "14px",
    alignItems: "center",
    flexWrap: "wrap",
  },

  linksOpen: {
    position: "absolute",
    top: "60px",
    left: 0,
    right: 0,
    backgroundColor: "#14b8a6",
    flexDirection: "column",
    padding: "15px",
    gap: "12px",
  },

  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: 500,
    padding: "6px 10px",
    borderRadius: "5px",
    transition: "background 0.3s",
  },

  logout: {
    backgroundColor: "#ef4444",
    border: "none",
    color: "white",
    padding: "6px 14px",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: 500,
  },
};

/* ===== Responsive Media Query (Inline workaround) ===== */
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(`
  @media (max-width: 900px) {
    nav div:nth-child(3) {
      display: none;
    }
    nav div:nth-child(2) {
      display: block;
    }
  }
`, styleSheet.cssRules.length);

export default Navbar;
