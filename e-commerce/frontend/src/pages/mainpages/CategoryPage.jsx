// /e-commerce/frontend/src/mainpages/CategoryPage.jsx
import { useEffect, useState } from "react";
import API from "../../api";
import ProductCard from "../../components/ProductCard";
import { useFilters } from "../../context/FilterContext";
import SearchBar from "../ProductListPage/SearchBar";
import ActiveFilterTags from "../ProductListPage/ActiveFilterTags";
import ProductFilters from "../ProductListPage/ProductFilters";
import Pagination from "../ProductListPage/Pagination";
import "../../styles/CategoryPage.css";

const CategoryPage = ({ categoryName }) => {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalProducts: 0,
  });

  const { filters, updateFilters, resetFiltersKeepCategory } = useFilters(); //

  // Set category on mount
  useEffect(() => {
    // because in the updatefilters from FilterContext.jsx has previous and new filters as well which has filter named "category" so we just have to pass the props to updateFilters and gave it an object and it will automaticall detect that category
    updateFilters({ category: categoryName, page: 1 });
  }, [categoryName]);

  // Fetch products whenever filters change
  useEffect(() => {
    fetchProducts();
  }, [filters]); // mount on every change in filters

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await API.get("/home/products/all", { params: filters });
      setProducts(res.data.products || []);
      setPagination({
        currentPage: res.data.page || res.data.currentPage || 1,
        totalPages: res.data.totalPages || 1,
        totalProducts: res.data.totalProducts || 0,
      });
    } catch (err) {
      console.error(`Error fetching ${categoryName}:`, err);
      setError(`Failed to load ${categoryName}. Please try again.`);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page) => updateFilters({ page });
  const handleResetFilters = () => resetFiltersKeepCategory();

  if (loading && products.length === 0) {
    return <div className="loading-state">Loading {categoryName}...</div>;
  }

  return (
    <div className="category-page">
      {/* HERO */}
      <div className="category-hero">
        <h1 className="hero-title">{categoryName}</h1>
        <p className="hero-subtitle">
          Explore premium {categoryName.toLowerCase()} curated for you
        </p>
      </div>
      {/* SEARCH & FILTERS */}
      <SearchBar />
      <ActiveFilterTags />
      <ProductFilters />
      {/* <div className="filters-section">
        <button onClick={handleResetFilters} className="reset-filters-btn">
          Reset All Filters
        </button>
      </div> */}

      {/* PRODUCTS */}
      <div className="products-container">
        <div className="section-header">
          <h2 className="section-title">{categoryName} Collection</h2>
          <p className="section-subtitle">
            {pagination.totalProducts > 0
              ? `Found ${
                  pagination.totalProducts
                } ${categoryName.toLowerCase()}`
              : `Explore our premium ${categoryName.toLowerCase()}`}
          </p>
        </div>

        {/* ERROR */}
        {error && (
          <div className="error-state">
            {error}
            <button onClick={fetchProducts} className="retry-btn">
              Retry
            </button>
          </div>
        )}

        {/* EMPTY */}
        {!error && !loading && products.length === 0 && (
          <div className="empty-state">
            <h3>No {categoryName.toLowerCase()} found</h3>
            <p>Try adjusting your filters or search terms.</p>
          </div>
        )}

        {/* GRID */}
        {products.length > 0 && (
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

        {/* PAGINATION */}
        {!loading && products.length > 0 && (
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
