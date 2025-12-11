// e-commerce/frontend/src/ProductListPage/ProductFilters.jsx
import { memo, useCallback, useMemo } from "react";
import "../../styles/ProductListPage/ProductList.css";
import { useFilters } from "../../context/FilterContext";
import SortDropdown from "./SortDropdown";

const ProductFilters = memo(() => {
  const {
    filters,
    handlePriceChange,
    handleRatingChange,
    handleSortChange,
    resetFiltersKeepCategory,
  } = useFilters();

  // 🎯 MEMOIZED: Price handlers
  const handleMinPriceChange = useCallback(
    (e) => {
      handlePriceChange("minPrice", e.target.value);
    },
    [handlePriceChange]
  );

  const handleMaxPriceChange = useCallback(
    (e) => {
      handlePriceChange("maxPrice", e.target.value);
    },
    [handlePriceChange]
  );

  // 🎯 MEMOIZED: Rating handler
  const handleRatingSelectChange = useCallback(
    (e) => {
      handleRatingChange(e.target.value);
    },
    [handleRatingChange]
  );

  // 🎯 MEMOIZED: Reset handler
  const handleResetFilters = useCallback(() => {
    resetFiltersKeepCategory();
  }, [resetFiltersKeepCategory]);

  // 🎯 MEMOIZED: Filter values
  const filterValues = useMemo(
    () => ({
      minPrice: filters.minPrice || "",
      maxPrice: filters.maxPrice || "",
      rating: filters.rating || "",
    }),
    [filters.minPrice, filters.maxPrice, filters.rating]
  );

  // 🎯 MEMOIZED: Rating options
  const ratingOptions = useMemo(
    () => [
      { value: "", label: "Any rating" },
      { value: "4", label: "4+ Stars" },
      { value: "3", label: "3+ Stars" },
      { value: "2", label: "2+ Stars" },
      { value: "1", label: "1+ Stars" },
    ],
    []
  );

  // 🎯 MEMOIZED: Check if filters are active
  const hasActiveFilters = useMemo(
    () =>
      !!(
        filters.minPrice ||
        filters.maxPrice ||
        filters.rating ||
        filters.sort
      ),
    [filters.minPrice, filters.maxPrice, filters.rating, filters.sort]
  );

  return (
    <div className="filter-controls">
      {/* PRICE RANGE */}
      <div className="filter-group">
        <label className="filter-label">Price</label>
        <div className="price-inputs">
          <input
            type="number"
            min="0"
            placeholder="Min"
            className="price-input"
            value={filterValues.minPrice}
            onChange={handleMinPriceChange}
            aria-label="Minimum price"
          />
          <span className="price-separator">—</span>
          <input
            type="number"
            min="0"
            placeholder="Max"
            className="price-input"
            value={filterValues.maxPrice}
            onChange={handleMaxPriceChange}
            aria-label="Maximum price"
          />
        </div>
      </div>

      {/* RATING */}
      <div className="filter-group">
        <label className="filter-label">Min Rating</label>
        <select
          className="filter-select"
          value={filterValues.rating}
          onChange={handleRatingSelectChange}
        >
          {ratingOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* SORT */}
      <div className="filter-group">
        <label className="filter-label">Sort</label>
        <SortDropdown />
      </div>

      {/* RESET - Only show when filters are active */}
      {hasActiveFilters && (
        <button className="reset-filters-btn" onClick={handleResetFilters}>
          Reset Filters
        </button>
      )}
    </div>
  );
});

ProductFilters.displayName = "ProductFilters";

export default ProductFilters;
