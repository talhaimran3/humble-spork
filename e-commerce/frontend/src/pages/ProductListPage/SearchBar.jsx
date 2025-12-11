// e-commerce/frontend/src/ProductListPage/SearchBar.jsx
import { memo, useCallback } from "react";
import "../../styles/ProductListPage/ProductList.css";
import { useFilters } from "../../context/FilterContext";

const SearchBar = memo(() => {
  const { filters, handleSearchChange } = useFilters();

  // 🎯 MEMOIZED: Search handler to prevent recreating function
  const handleSearch = useCallback(
    (e) => {
      handleSearchChange(e.target.value);
    },
    [handleSearchChange]
  );

  // 🎯 MEMOIZED: Search value
  const searchValue = filters.search || "";

  return (
    <div className="search-box">
      {/* only re-render when search input changes  */}
      <input
        type="text"
        placeholder="Search products..."
        value={searchValue}
        onChange={handleSearch}
        className="search-input"
        aria-label="Search products"
      />
      <span className="search-icon" aria-hidden>
        🔍
      </span>
    </div>
  );
});

SearchBar.displayName = "SearchBar";

export default SearchBar;
