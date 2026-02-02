import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./auth/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

// Auth
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import AuthLanding from "./pages/auth/AuthLanding";

// Orders
import OrderList from "./pages/orders/OrderList";
import CreateOrder from "./pages/orders/CreateOrder";
import EditOrder from "./pages/orders/EditOrder";

// Shipments
import ShipmentList from "./pages/shipments/ShipmentList";
import TrackShipment from "./pages/shipments/TrackShipment";
import ShipmentEvents from "./pages/shipments/ShipmentEvents";
import CreateShipmentEvent from "./pages/shipments/CreateShipmentEvent";
import CreateShipment from "./pages/shipments/CreateShipment"; // ✅ NEW

// Carriers
import CarrierList from "./pages/carriers/CarrierList";
import CreateCarrier from "./pages/carriers/CreateCarrier";
import EditCarrier from "./pages/carriers/EditCarrier";

// Inventory
import InventoryList from "./pages/inventory/InventoryList";
import AddInventory from "./pages/inventory/AddInventory";
import UpdateStock from "./pages/inventory/UpdateStock";
import TransferStock from "./pages/inventory/TransferStock";
import CheckAvailability from "./pages/inventory/CheckAvailability";

// Inventory Transactions
import InventoryTransactionList from "./pages/inventory-transactions/InventoryTransactionList";
import InventoryTransactionDetails from "./pages/inventory-transactions/InventoryTransactionDetails";

// Products
import ProductList from "./pages/products/ProductList";
import CreateProduct from "./pages/products/CreateProduct";
import EditProduct from "./pages/products/EditProduct";
import ProductAvailability from "./pages/products/ProductAvailability";

// Warehouses
import WarehouseList from "./pages/warehouses/WarehouseList";
import CreateWarehouse from "./pages/warehouses/CreateWarehouse";
import EditWarehouse from "./pages/warehouses/EditWarehouse";

// Returns
import ReturnList from "./pages/returns/ReturnList";
import CreateReturn from "./pages/returns/CreateReturn";
import EditReturn from "./pages/returns/EditReturn";
import ReturnDetails from "./pages/returns/ReturnDetails";

const Dashboard = () => (
  <h1>
    A Real-Time Shipment and Inventory Tracking System for E-commerce. This
    system focuses on the supply chain, providing visibility from warehouse
    to customer
  </h1>
);

/* ================= ROUTES HANDLER ================= */
const AppRoutes = () => {
  const { token } = useAuth();

  return (
    <>
      {token && <Navbar />}

      <Routes>
        {/* LANDING */}
        <Route
          path="/"
          element={token ? <Navigate to="/dashboard" /> : <AuthLanding />}
        />

        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* PUBLIC */}
        <Route path="/track" element={<TrackShipment />} />

        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* ORDERS */}
        <Route path="/orders" element={<ProtectedRoute><OrderList /></ProtectedRoute>} />
        <Route path="/orders/new" element={<ProtectedRoute><CreateOrder /></ProtectedRoute>} />
        <Route path="/orders/edit/:id" element={<ProtectedRoute><EditOrder /></ProtectedRoute>} />

        {/* SHIPMENTS */}
        <Route path="/shipments" element={<ProtectedRoute><ShipmentList /></ProtectedRoute>} />
        <Route path="/shipments/new" element={<ProtectedRoute><CreateShipment /></ProtectedRoute>} /> {/* ✅ NEW */}
        <Route path="/shipments/:shipmentId/events" element={<ProtectedRoute><ShipmentEvents /></ProtectedRoute>} />
        <Route path="/shipments/:shipmentId/events/new" element={<ProtectedRoute><CreateShipmentEvent /></ProtectedRoute>} />

        {/* CARRIERS */}
        <Route path="/carriers" element={<ProtectedRoute><CarrierList /></ProtectedRoute>} />
        <Route path="/carriers/new" element={<ProtectedRoute><CreateCarrier /></ProtectedRoute>} />
        <Route path="/carriers/edit/:id" element={<ProtectedRoute><EditCarrier /></ProtectedRoute>} />

        {/* INVENTORY */}
        <Route path="/inventory" element={<ProtectedRoute><InventoryList /></ProtectedRoute>} />
        <Route path="/inventory/new" element={<ProtectedRoute><AddInventory /></ProtectedRoute>} />
        <Route path="/inventory/update/:id" element={<ProtectedRoute><UpdateStock /></ProtectedRoute>} />
        <Route path="/inventory/transfer" element={<ProtectedRoute><TransferStock /></ProtectedRoute>} />
        <Route path="/inventory/check" element={<ProtectedRoute><CheckAvailability /></ProtectedRoute>} />

        {/* INVENTORY TRANSACTIONS */}
        <Route path="/inventory-transactions" element={<ProtectedRoute><InventoryTransactionList /></ProtectedRoute>} />
        <Route path="/inventory-transactions/:id" element={<ProtectedRoute><InventoryTransactionDetails /></ProtectedRoute>} />

        {/* PRODUCTS */}
        <Route path="/products" element={<ProtectedRoute><ProductList /></ProtectedRoute>} />
        <Route path="/products/new" element={<ProtectedRoute><CreateProduct /></ProtectedRoute>} />
        <Route path="/products/edit/:id" element={<ProtectedRoute><EditProduct /></ProtectedRoute>} />
        <Route path="/products/:id/availability" element={<ProtectedRoute><ProductAvailability /></ProtectedRoute>} />

        {/* WAREHOUSES */}
        <Route path="/warehouses" element={<ProtectedRoute><WarehouseList /></ProtectedRoute>} />
        <Route path="/warehouses/new" element={<ProtectedRoute><CreateWarehouse /></ProtectedRoute>} />
        <Route path="/warehouses/edit/:id" element={<ProtectedRoute><EditWarehouse /></ProtectedRoute>} />

        {/* RETURNS */}
        <Route path="/returns" element={<ProtectedRoute><ReturnList /></ProtectedRoute>} />
        <Route path="/returns/new" element={<ProtectedRoute><CreateReturn /></ProtectedRoute>} />
        <Route path="/returns/edit/:id" element={<ProtectedRoute><EditReturn /></ProtectedRoute>} />
        <Route path="/returns/:id" element={<ProtectedRoute><ReturnDetails /></ProtectedRoute>} />

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
};

/* ================= APP ================= */
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
