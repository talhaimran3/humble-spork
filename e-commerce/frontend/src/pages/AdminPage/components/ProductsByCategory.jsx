// e-commerce/frontend/src/pages/AdminPage/components/ProductsByCategory.jsx
// No changes needed.
import { useEffect, useState } from "react";
import API from "../../../api";
import { PieChart } from "@mui/x-charts/PieChart";
import "../../../styles/AdminPage/ProductsByCategory.css";

const ProductsByCategory = () => {
  const [result, setResult] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await API.get("/category/salesbycategory");
        setResult(res.data.category || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategory();
  }, []);

  const chartData = result.map((cat, i) => ({
    id: cat._id || i,
    value: cat.productCount || 0,
    label: cat.name || "—",
  }));

  if (loading) {
    return <div className="container loading">Loading...</div>;
  }

  return (
    <div className="container">
      <h1 className="title">Products by Category</h1>
      <p className="count">Categories: {result.length}</p>

      <div className="grid">
        {/* Pie Chart */}
        <div className="chart-card">
          <PieChart
            series={[
              {
                data: chartData,
                innerRadius: "40%",
                outerRadius: "90%",
                paddingAngle: 3,
                cornerRadius: 6,
              },
            ]}
            height={320}
            margin={{ top: 20, bottom: 20, left: 20, right: 20 }}
            slotProps={{ legend: { hidden: true } }}
          />
        </div>

        {/* List */}
        <div className="list-card">
          {result.map((cat, i) => (
            <div className="list-row" key={cat._id || i}>
              <span className="index">{i + 1}</span>
              <span className="name">{cat.name || "Unnamed"}</span>
              <span className="badge">{cat.productCount || 0}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsByCategory;