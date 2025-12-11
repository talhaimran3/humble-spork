// src/ProductListPage/ProductGrid.jsx
import React, { memo, useMemo } from "react";
import ProductCard from "../../components/ProductCard";
import "../../styles/ProductListPage/ProductList.css";

const ProductGrid = memo(({ products = [] }) => {
  // 🎯 MEMOIZED: Check if products are empty
  const isEmpty = useMemo(() => !products || products.length === 0, [products]);

  // 🎯 MEMOIZED: Products array reference
  const productsToRender = useMemo(() => products || [], [products]);

  if (isEmpty) {
    return (
      <div className="empty-state">
        <h3>No products found</h3>
        <p>Try changing filters or search terms.</p>
      </div>
    );
  }

  return (
    <div className="products-grid">
      {productsToRender.map((product) => (
        <ProductCard key={product._id || product.id} product={product} />
      ))}
    </div>
  );
});

ProductGrid.displayName = "ProductGrid";

export default ProductGrid;
