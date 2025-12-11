// e-commerce/frontend/src/pages/AdminPage/Dashboard.jsx
import { useEffect, useState } from "react";
import API from "../../api";
import StatCard from "./components/statCard.jsx";
import "../../styles/AdminPage/Dashboard.css";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await API.get("/admin/dashboard/stats");
        setStats(res.data); // <-- store full backend response
      } catch (err) {
        console.error("Failed to load stats", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading || !stats) {
    return <div className="dashboard-loading">Loading dashboard...</div>;
  }

  return(
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtitle">
          Welcome back! Here's what's happening today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="dashboard-content">
        <div className="stats-grid">
          {/* USERS */}
          <StatCard
            title="Total Users"
            value={stats.totalUsers.toLocaleString()}
            change={
              stats.changeUsers !== null
                ? `${stats.changeUsers > 0 ? "+" : ""}${stats.changeUsers}% from last month`
                : "No previous data"
            }
            icon="Users"
            color="blue"
          />

          {/* ORDERS */}
          <StatCard
            title="Total Orders"
            value={stats.totalOrders.toLocaleString()}
            change={
              stats.changeOrders !== null
                ? `${stats.changeOrders > 0 ? "+" : ""}${stats.changeOrders}% from last week`
                : "No previous data"
            }
            icon="Package"
            color="amber"
          />

          {/* REVENUE */}
          <StatCard
            title="Total Revenue"
            value={`$${Number(stats.totalRevenue).toLocaleString(undefined, {
              minimumFractionDigits: 2,
            })}`}
            change={
              stats.changeRevenue !== null
                ? `${stats.changeRevenue > 0 ? "+" : ""}${stats.changeRevenue}% from yesterday`
                : "No previous data"
            }
            icon="DollarSign"
            color="emerald"
          />

          {/* PENDING ORDERS */}
          <StatCard
            title="Pending Orders"
            value={stats.pendingOrders}
            change={`${stats.pendingOrders} pending`}
            icon="Clock"
            color="orange"
          />
        </div>

        {/* SALES CHART SECTION (Optional) */}
        {/* 
        <div className="chart-section">
          <SalesChart data={stats.salesChart} />
        </div>
        */}

        {/* TOP PRODUCTS SECTION (Optional) */}
        {/* 
        <div className="top-products-section">
          <h2>Top Selling Products</h2>
          {stats.topProducts.map((p) => (
            <TopProductCard key={p.name} product={p} />
          ))}
        </div>
        */}
      </div>
    </div>
  );
};

export default Dashboard;
