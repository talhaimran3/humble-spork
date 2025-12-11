//e-commerce/frontend/src/pages/Accessories.jsx
import { useEffect, useState } from "react";
import API from "../../api";
import "../../styles/Accessories.css";
import { Link } from "react-router-dom";

const Accessories = () => {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        console.log("fetching products...... ");
        const res = await API.get("/home/products/productsacc");
        console.log("products data received ...", res.data.products);
        setProducts(res.data.products || []);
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
      <div className="home-loading">Loading premium workspace products...</div>
    );
  }

  return (
    <div className="home-page">
      <div className="home-products">
        <h2 className="home-section-title">Our Collection</h2>

        {products.length === 0 ? (
          <div className="home-empty">No products found</div>
        ) : (
          <div className="home-grid">
            {products.map((p) => (
              <div key={p._id} className="home-product-card">
                <div className="home-product-img">
                  {p.images && p.images.length > 0 ? (
                    <img src={p.images[0]} alt={p.name} className="home-img" />
                  ) : (
                    "Product Image"
                  )}
                </div>
                <div className="home-product-details">
                  <Link to={`/${p.name}/${p._id}`}>
                    {" "}
                    <h3 className="home-product-name">{p.name}</h3>
                  </Link>
                  <p className="home-product-price">${p.price}</p>
                  <p className="home-product-category">
                    {p.category?.name || "Uncategorized"}
                  </p>
                  <span
                    className={`home-product-stock ${
                      p.stock > 0 ? "home-stock-in" : "home-stock-out"
                    }`}
                  >
                    {p.stock > 0 ? "In Stock" : "Out of Stock"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Accessories;
