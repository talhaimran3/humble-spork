// e-commerce/frontend/src/components/ProductCard.jsx
import React, { memo, useMemo } from "react";
import { Link } from "react-router-dom";
import "../styles/components/ProductCard.css";

const ProductCard = memo(
  ({
    product,
    showNewBadge = false,
    showSaleBadge = false,
    discountPercentage,
    originalPrice,
    salePrice,
  }) => {
    const { _id, name, price, images, description, stock, featured, category } = product;

    const priceInfo = useMemo(() => {
      const displayPrice = salePrice || price;
      const showDiscount = originalPrice && salePrice && originalPrice > salePrice;
      
      return { displayPrice, showDiscount };
    }, [salePrice, price, originalPrice]); // ✅ Correct dependencies

    const badges = useMemo(() => {
      const badgeElements = [];
      
      if (showNewBadge) {
        badgeElements.push(<span key="new" className="new-badge">New</span>);
      }
      
      if (showSaleBadge && discountPercentage) {
        badgeElements.push(
          <span key="sale" className="sale-badge">{discountPercentage}% OFF</span>
        );
      }
      
      if (featured) {
        badgeElements.push(<span key="featured" className="featured-badge">Premium</span>);
      }
      
      return badgeElements;
    }, [showNewBadge, showSaleBadge, discountPercentage, featured]);

    // 🎯 MEMOIZED: Description truncation
    const truncatedDescription = useMemo(() => {
      if (!description) return 'No description available';
      return description.length > 120 ? 
        `${description.substring(0, 120)}...` : description;
    }, [description]);

    // 🎯 MEMOIZED: Stock status
    const stockStatus = useMemo(() => {
      const isInStock = stock > 0;
      return {
        text: isInStock ? "In Stock" : "Out of Stock",
        className: `stock-status ${isInStock ? "stock-in" : "stock-out"}`
      };
    }, [stock]);

    // 🎯 MEMOIZED: Image URL with fallback
    const imageUrl = useMemo(() => {
      return images && images.length > 0 ? images[0] : '/images/placeholder.jpg';
    }, [images]);

    console.log(`🔄 Rendering ProductCard: ${name}`); // Debug re-renders

    return (
      <div className="product-card">
        <div className="product-image-container">
          <img 
            src={imageUrl} 
            alt={name} 
            className="product-image" 
            loading="lazy" // ✅ Added lazy loading
          />
          
          <div className="product-badges">
            {badges}
          </div>
        </div>

        <div className="product-info">
          <Link to={`/product/${_id}`} className="product-link">
            <h3 className="product-name">{name}</h3>
          </Link>

          <div className="product-pricing">
            {priceInfo.showDiscount ? (
              <>
                <span className="sale-price">${priceInfo.displayPrice}</span>
                <span className="original-price">${originalPrice}</span>
              </>
            ) : (
              <span className="product-price">${priceInfo.displayPrice}</span>
            )}
          </div>

          <p className="product-description">
            {truncatedDescription}
          </p>

          <span className={stockStatus.className}>
            {stockStatus.text}
          </span>
          
          <p className="product-category">
            Category: {category?.name || 'Uncategorized'}
          </p>
        </div>
      </div>
    );
  },
  // 🎯 CUSTOM COMPARISON FUNCTION for React.memo
  (prevProps, nextProps) => {
    // Only re-render if these specific props change
    return (
      prevProps.product._id === nextProps.product._id &&
      prevProps.product.name === nextProps.product.name &&
      prevProps.product.price === nextProps.product.price &&
      prevProps.product.salePrice === nextProps.product.salePrice &&
      prevProps.product.images?.[0] === nextProps.product.images?.[0] &&
      prevProps.product.stock === nextProps.product.stock &&
      prevProps.product.featured === nextProps.product.featured &&
      prevProps.product.description === nextProps.product.description &&
      prevProps.showNewBadge === nextProps.showNewBadge &&
      prevProps.showSaleBadge === nextProps.showSaleBadge &&
      prevProps.discountPercentage === nextProps.discountPercentage &&
      prevProps.originalPrice === nextProps.originalPrice
    );
  }
);

// ✅ Add display name for better debugging
ProductCard.displayName = "ProductCard";

export default ProductCard;