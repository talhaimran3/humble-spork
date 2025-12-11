// e-commerce/frontend/src/ProductListPage/ProductList.jsx
import { useEffect, useState, useCallback } from "react";
import API from "../../api.js";
import ProductGrid from "./ProductGrid";
import ProductFilters from "./ProductFilters";
import SearchBar from "./SearchBar";
import Pagination from "./Pagination";
import ActiveFilterTags from "./ActiveFilterTags";
import { useFilters } from "../../context/FilterContext";
import "../../styles/ProductListPage/ProductList.css";

const ProductListPage = () => {
  const { filters, cleanFilters, updateFilters } = useFilters();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalProducts: 0,
  });

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const params = cleanFilters(); // This returns a clean query object
      const res = await API.get("/home/products/all", { params });

      setProducts(res.data.products || []);
      setPagination({
        currentPage: res.data.page || 1,
        totalPages: res.data.totalPages || 1,
        totalProducts: res.data.totalProducts || 0,
      });
    } catch (err) {
      console.error("Error fetching products:", err);
      setError("Failed to load products. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [filters, cleanFilters]);

  // Re-fetch whenever filters change (safe because cleanFilters changes reference when needed)
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handlePageChange = useCallback(
    (page) => {
      updateFilters({ page });
    },
    [updateFilters]
  );

  const showPagination =
    !loading && products.length > 0 && pagination.totalPages > 1;

  return (
    <div className="product-list-page">
      <div className="page-header">
        <h1>Shop All Products</h1>
        <p>Discover our premium collection</p>
      </div>

      <SearchBar />
      <ActiveFilterTags />
      <ProductFilters />

      {error && (
        <div className="error-state">
          {error}
          <button onClick={fetchProducts} className="retry-btn">
            Try Again
          </button>
        </div>
      )}

      <ProductGrid products={products} loading={loading} />

      {showPagination && (
        <Pagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
};

export default ProductListPage;
