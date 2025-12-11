import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../api";
import "../../styles/SingleProductPage.css";

const SingleProductPage = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const { id } = useParams();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await API.get(`/home/products/${id}`);
        setProduct(res.data.product);
      } catch (error) {
        console.log("Could not fetch the product in the frontend:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <div className="loading">Loading product...</div>;
  }

  if (!product) {
    return <div className="error">Product not found</div>;
  }

  return (
    <div className="single-product-page">
      <div className="product-container">
        {/* Product Images */}
        <div className="product-images">
          <div className="main-image">
            <img
              src={
                product.images && product.images.length > 0
                  ? product.images[selectedImage]
                  : "/placeholder-image.jpg"
              }
              alt={product.name}
            />
          </div>
          {product.images && product.images.length > 1 && (
            <div className="image-thumbnails">
              {product.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  className={
                    selectedImage === index ? "thumbnail active" : "thumbnail"
                  }
                  onClick={() => setSelectedImage(index)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="product-details">
          <h1 className="product-title">{product.name}</h1>

          <div className="price-section">
            {product.onSale ? (
              <div className="sale-pricing">
                <span className="original-price">${product.price}</span>
                <span className="sale-price">${product.salePrice}</span>
                <span className="discount-badge">
                  {product.discountPercentage}% OFF
                </span>
              </div>
            ) : (
              <span className="regular-price">${product.price}</span>
            )}
          </div>

          <p className="product-description">
            {product.description || "No description available."}
          </p>

          <div className="product-meta">
            <div className="meta-item">
              <strong>Category:</strong>
              <span>{product.category?.name || "Uncategorized"}</span>
            </div>
            <div className="meta-item">
              <strong>Availability:</strong>
              <span
                className={`stock-status ${
                  product.stock > 0 ? "in-stock" : "out-of-stock"
                }`}
              >
                {product.stock > 0
                  ? `In Stock (${product.stock} available)`
                  : "Out of Stock"}
              </span>
            </div>
            {product.featured && (
              <div className="meta-item">
                <span className="featured-badge">⭐ Featured Product</span>
              </div>
            )}
          </div>

          <div className="product-actions">
            <button className="add-to-cart-btn" disabled={product.stock === 0}>
              {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
            </button>
            <button className="wishlist-btn">♡ Add to Wishlist</button>
          </div>

          <div className="product-features">
            <h3>Product Features</h3>
            <ul>
              <li>Premium quality materials</li>
              <li>Free shipping on all orders</li>
              <li>30-day return policy</li>
              <li>24/7 customer support</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProductPage;
