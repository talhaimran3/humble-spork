//e-commerce/frontend/src/mainpages/NewArrivals.jsx
import { useEffect, useState } from "react";
import API from "../../api";
import ProductCard from "../../components/ProductCard";
import "../../styles/NewArrivals.css";

const NewArrivals = () => {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await API.get("/home/products/new");
        setProducts(res.data.newarrivals || []);
      } catch (error) {
        console.log({ message: "can't receive data in the frontend!", error });
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="new-arrivals-loading">
        <div className="loading-spinner"></div>
        <p>Discovering new arrivals...</p>
      </div>
    );
  }

  return (
    <div className="new-arrivals-page">
      {/* Hero Section */}
      <section className="new-arrivals-hero">
        <div className="hero-content">
          <h1 className="hero-title">New Arrivals</h1>
          <p className="hero-subtitle">
            Discover our latest collection of premium products, carefully
            curated for those who appreciate exceptional quality and design
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="new-arrivals-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Latest Additions</h2>
            <p className="section-subtitle">
              Fresh from our workshop, explore the newest additions to our
              collection
            </p>
          </div>

          {products.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📦</div>
              <h3>No new arrivals yet</h3>
              <p>Check back soon for our latest products</p>
            </div>
          ) : (
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  showNewBadge={true}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default NewArrivals;
