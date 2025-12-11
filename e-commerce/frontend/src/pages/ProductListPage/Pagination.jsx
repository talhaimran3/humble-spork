// e-commerce/frontend/src/ProductListPage/Pagination.jsx
import { useMemo, useCallback, memo } from "react";
import "../../styles/ProductListPage/ProductList.css";

const Pagination = memo(
  ({ currentPage, totalPages, onPageChange, showPageInfo = true }) => {
    // 🎯 MEMOIZED: Calculate if buttons should be disabled
    const { isFirstPage, isLastPage } = useMemo(() => {
      console.log("🔢 Calculating page states...");
      return {
        isFirstPage: currentPage === 1,
        isLastPage: currentPage === totalPages,
      };
    }, [currentPage, totalPages]);

    // 🎯 MEMOIZED: Page change handlers to prevent recreating functions
    const handlePrevious = useCallback(() => {
      // these will not re-render unless currentPage or inPageChange changes
      onPageChange(currentPage - 1);
    }, [currentPage, onPageChange]);

    const handleNext = useCallback(() => {
      // these will not re-render unless currentPage or inPageChange changes
      onPageChange(currentPage + 1);
    }, [currentPage, onPageChange]);

    // 🎯 MEMOIZED: Page info text
    const pageInfo = useMemo(() => {
      return `Page ${currentPage} of ${totalPages}`;
    }, [currentPage, totalPages]);

    // Don't render if there's only one page
    if (totalPages <= 1) return null;

    return (
      <div
        className="pagination"
        role="navigation"
        aria-label="Product pagination"
      >
        {/* Previous Button */}
        {/* it will not re-render unless something in dependncies changes  */}
        <button
          className="pagination-btn prev-btn"
          disabled={isFirstPage}
          onClick={handlePrevious}
          aria-label="Go to previous page"
        >
          Previous
        </button>

        {/* Page Info */}
        {showPageInfo && (
          <span className="page-info" aria-live="polite">
            {pageInfo}
          </span>
        )}

        {/* Next Button */}
        {/* it will not re-render unless something in dependncies changes  */}

        <button
          className="pagination-btn next-btn"
          disabled={isLastPage}
          onClick={handleNext}
          aria-label="Go to next page"
        >
          Next
        </button>
      </div>
    );
  }
);

export default Pagination;
