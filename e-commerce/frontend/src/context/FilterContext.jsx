// e-commerce/frontend/src/context/FilterContext.jsx
import { createContext, useContext, useState, useCallback } from "react";

const FilterContext = createContext(undefined);

export const useFilters = () => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error("useFilters must be used within a FilterProvider");
  }
  return context;
};

export const FilterProvider = ({ children }) => {
  const [filters, setFilters] = useState({
    category: "",
    search: "",
    minPrice: "",
    maxPrice: "",
    rating: "",
    page: 1,
    limit: 12,
    sort: "newest", // default sort
  });

  // Generic filter updater
  const updateFilters = useCallback((newFilters) => {
    setFilters((prev) => ({
      ...prev,
      ...newFilters,
      // Always reset to page 1 when any filter (except page) changes
      ...(newFilters.page === undefined ? { page: 1 } : {}),
    }));
  }, []);

  // Specific handlers (memoized)
  const handleSearchChange = useCallback((value) => {
    updateFilters({ search: value.trim() });
  }, [updateFilters]);

  const handlePriceChange = useCallback((key, value) => {
    const numValue = value === "" ? "" : Number(value);
    if (value !== "" && (isNaN(numValue) || numValue < 0)) return; // prevent invalid input
    updateFilters({ [key]: value });
  }, [updateFilters]);

  const handleRatingChange = useCallback((value) => {
    updateFilters({ rating: value });
  }, [updateFilters]);

  const handleSortChange = useCallback((value) => {
    updateFilters({ sort: value });
  }, [updateFilters]);

  const handlePageChange = useCallback((page) => {
    updateFilters({ page: Math.max(1, Number(page)) });
  }, [updateFilters]);

  // Reset helpers
  const resetFiltersKeepCategory = useCallback(() => {
    setFilters((prev) => ({
      ...prev,
      search: "",
      minPrice: "",
      maxPrice: "",
      rating: "",
      sort: "newest",
      page: 1,
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({
      category: "",
      search: "",
      minPrice: "",
      maxPrice: "",
      rating: "",
      page: 1,
      limit: 12,
      sort: "newest",
    });
  }, []);

  // Remove single filter (used by ActiveFilterTags)
  const removeFilter = useCallback((key) => {
    const resetMap = {
      search: "",
      minPrice: "",
      maxPrice: "",
      rating: "",
      sort: "newest", // optional: reset sort when removed
    };
    if (key in resetMap) {
      updateFilters({ [key]: resetMap[key] });
    }
  }, [updateFilters]);

  // Check if any non-default filter is active (excluding page/limit)
  const hasActiveFilters = useCallback(() => {
    return !!(
      filters.search ||
      filters.minPrice ||
      filters.maxPrice ||
      filters.rating ||
      (filters.sort && filters.sort !== "newest")
    );
  }, [filters]);

  // Clean filters for API: remove empty/null/undefined values
  const cleanFilters = useCallback(() => {
    const cleaned = {};
    for (const [key, value] of Object.entries(filters)) {
      if (
        value !== null &&
        value !== undefined &&
        value !== "" &&
        // Don't send default sort if it's "newest" (optional, saves bandwidth)
        !(key === "sort" && value === "newest")
      ) {
        cleaned[key] = value;
      }
    }
    return cleaned;
  }, [filters]);

  const value = {
    filters,
    updateFilters,
    handleSearchChange,
    handlePriceChange,
    handleRatingChange,
    handleSortChange,
    handlePageChange,
    resetFilters,
    resetFiltersKeepCategory,
    hasActiveFilters,
    removeFilter,
    cleanFilters,
  };

  return (
    <FilterContext.Provider value={value}>
      {children}
    </FilterContext.Provider>
  );
};