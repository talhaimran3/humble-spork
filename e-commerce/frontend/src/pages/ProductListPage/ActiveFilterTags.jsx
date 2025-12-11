// e-commerce/frontend/src/ProductListPage/ActiveFilterTags.jsx
import { useMemo } from "react";
import { useFilters } from "../../context/FilterContext";
import "../../styles/ProductListPage/ProductList.css";

const ActiveFilterTags = () => {
  const { filters, removeFilter } = useFilters();

  const activeFilters = useMemo(() => {
    const tags = [];

    if (filters.search?.trim()) {
      tags.push({
        key: "search",
        label: `Search: "${filters.search}"`,
      });
    }

    if (filters.minPrice) {
      tags.push({
        key: "minPrice",
        label: `Min Price: $${filters.minPrice}`,
      });
    }

    if (filters.maxPrice) {
      tags.push({
        key: "maxPrice",
        label: `Max Price: $${filters.maxPrice}`,
      });
    }

    if (filters.rating) {
      tags.push({
        key: "rating",
        label: `Rating: ${filters.rating}+ Stars`,
      });
    }

    if (filters.sort && filters.sort !== "newest") {
      // "newest" is default, optional
      const sortLabels = {
        "price-low": "price_asc",
        "price-high": "price_desc",
        newest: "latest",
        rating: "Highest Rated",
      };
      tags.push({
        key: "sort",
        label: `Sort: ${sortLabels[filters.sort] || filters.sort}`,
      });
    }

    return tags; // This was missing before!
  }, [
    filters.search,
    filters.minPrice,
    filters.maxPrice,
    filters.rating,
    filters.sort,
  ]);

  // Only show if there are actual tags
  if (activeFilters.length === 0) return null;

  return (
    <div className="active-filters" aria-live="polite">
      <span className="active-filters-label">Active Filters:</span>

      {activeFilters.map((tag) => (
        <span key={tag.key} className="filter-tag">
          {tag.label}
          <button
            onClick={() => removeFilter(tag.key)}
            aria-label={`Remove ${tag.label} filter`}
          >
            ×
          </button>
        </span>
      ))}
    </div>
  );
};

export default ActiveFilterTags;
