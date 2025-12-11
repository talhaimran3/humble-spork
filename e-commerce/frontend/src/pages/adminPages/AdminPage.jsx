// e-commerce/frontend/src/adminPages/AdminPage.jsx

import React, { useState, useEffect } from "react";
import API from "../../api.js";
import "../../styles/AdminPage.css";
import { Link } from "react-router-dom";

const AdminPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await API.get("/admin/home/products");
        setProducts(res.data.products || []);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const putOnSale = async (productId, discountPercentage) => {
    try {
      const res = await API.put(`/admin/products/${productId}/sale`, {
        discountPercentage: discountPercentage,
      });
      setProducts(
        products.map((product) =>
          product._id === productId
            ? {
                ...product,
                onSale: true,
                discountPercentage,
                salePrice: res.data.product.salePrice,
              }
            : product
        )
      );
    } catch (error) {
      console.error("Error putting product on sale:", error);
      alert(
        "Error: " + (error.response?.data?.message || "Something went wrong")
      );
    }
  };

  const removeFromSale = async (productId) => {
    try {
      await API.delete(`/admin/products/${productId}/sale`);

      setProducts(
        products.map((product) =>
          product._id === productId
            ? {
                ...product,
                onSale: false,
                discountPercentage: null,
                salePrice: null,
              }
            : product
        )
      );
    } catch (error) {
      console.error("Error removing product from sale:", error);
      alert(
        "Error: " + (error.response?.data?.message || "Something went wrong")
      );
    }
  };

  const updateProductDiscount = (productId, discount) => {
    setProducts(
      products.map((product) =>
        product._id === productId
          ? { ...product, tempDiscount: discount }
          : product
      )
    );
  };

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  return (
    <div className="admin-sales">
      <h1>Manage Product Sales</h1>
      <p className="subtitle">
        Set individual discount percentages for each product
      </p>
      <Link to={"/category"}>
        <h2>Categories Page</h2>
      </Link>
      <Link to={"/admindashboard"}>
        <h2>Admin Dashboard</h2>
      </Link>
      <Link to={"/adminproducts"}>
        <h2>Products Page</h2>
      </Link>
      <div className="products-list">
        <h2>All Products ({products.length})</h2>
        {products.map((product) => (
          <div
            key={product._id}
            className={`product-item ${product.onSale ? "on-sale" : ""}`}
          >
            <div className="product-info">
              <Link to={`/${product.name}/${product._id}`}>
                {" "}
                <h3>{product.name}</h3>
              </Link>
              <p className="original-price">Original: ${product.price}</p>
              {product.onSale && (
                <p className="sale-info">
                  Sale Price: ${product.salePrice} ({product.discountPercentage}
                  % off)
                </p>
              )}
            </div>

            <div className="product-actions">
              {!product.onSale ? (
                <div className="sale-setup">
                  <input
                    type="number"
                    min="1"
                    max="99"
                    placeholder="0"
                    value={product.tempDiscount || ""}
                    onChange={(e) =>
                      updateProductDiscount(product._id, e.target.value)
                    }
                    className="discount-input"
                  />
                  <span>% off</span>
                  <button
                    onClick={() =>
                      putOnSale(product._id, Number(product.tempDiscount || 10))
                    }
                    className="btn-sale"
                    disabled={!product.tempDiscount}
                  >
                    Apply Sale
                  </button>
                </div>
              ) : (
                <div className="sale-active">
                  <span className="current-discount">
                    {product.discountPercentage}% off
                  </span>
                  <button
                    onClick={() => removeFromSale(product._id)}
                    className="btn-remove"
                  >
                    Remove Sale
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminPage;
