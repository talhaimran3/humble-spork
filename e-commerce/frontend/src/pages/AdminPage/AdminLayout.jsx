// e-commerce/frontend/src/pages/AdminPage/AdminLayout.jsx
// No changes needed.
import { useState } from "react";
import Dashboard from "./Dashboard";
import Sidebar from "./Sidebar";
import TopBar from "./Topbar";
import "../../styles/AdminPage/AdminLayout.css";
import RecentOrders from "./components/RecentOrders";
import PopularProducts from "./components/PopularProducts";
import ProductsByCategory from "./components/ProductsByCategory";

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="admin-layout">
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
      <div className="admin-main">
        <TopBar onMenuToggle={toggleSidebar} isSidebarOpen={isSidebarOpen} />
        <main className="admin-content">
          <Dashboard />
          <RecentOrders />
          <PopularProducts />
          <ProductsByCategory />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;