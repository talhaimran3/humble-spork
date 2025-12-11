// e-commerce/frontend/src/ProductListPage/SortDropdown.jsx
import { memo, useCallback, useMemo } from "react";
import { useFilters } from "../../context/FilterContext";
import "../../styles/ProductListPage/ProductList.css";

const SortDropdown = memo(() => {
  const { filters, handleSortChange } = useFilters();

  const handleChange = useCallback(
    (e) => {
      handleSortChange(e.target.value);
    },
    [handleSortChange]
  );

  // Options never change → empty dependency array
  const sortOptions = useMemo(
    () => [
      { value: "newest", label: "Newest" },
      { value: "price-low", label: "Price: Low to High" },
      { value: "price-high", label: "Price: High to Low" },
      { value: "rating", label: "Highest Rated" },
    ],
    [] // Fixed: no need to depend on filters.sort
  );

  return (
    <select
      value={filters.sort || "newest"}
      onChange={handleChange}
      className="sort-select"
      aria-label="Sort products"
    >
      {sortOptions.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
});

SortDropdown.displayName = "SortDropdown";
export default SortDropdown;
