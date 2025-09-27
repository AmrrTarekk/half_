import { ChevronLeft, ChevronRight } from "lucide-react";
import Button from "../button";
import styles from "./styles.module.scss";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
  className?: string;
}

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  isLoading = false,
  className = "",
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const getVisiblePages = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (
      let i = Math.max(2, currentPage - delta);
      i <= Math.min(totalPages - 1, currentPage + delta);
      i++
    ) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, "...");
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push("...", totalPages);
    } else {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  const visiblePages = getVisiblePages();

  return (
    <div className={`${styles.paginationContainer} ${className}`}>
      {/* Previous Button */}
      <Button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1 || isLoading}
        className={`${styles.navigationButton} ${
          currentPage === 1 || isLoading ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        <ChevronRight className="w-4 h-4" />
        السابق
      </Button>

      {/* Page Numbers */}
      <div className="flex items-center gap-1">
        {visiblePages.map((page, index) => (
          <div key={index}>
            {page === "..." ? (
              <span className={styles.dots}>...</span>
            ) : (
              <Button
                type="button"
                onClick={() => onPageChange(page as number)}
                disabled={isLoading}
                className={`${styles.pageNumber} ${
                  currentPage === page ? styles.active : ""
                } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                {page}
              </Button>
            )}
          </div>
        ))}
      </div>

      {/* Next Button */}
      <Button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages || isLoading}
        className={`${styles.navigationButton} ${
          currentPage === totalPages || isLoading
            ? "opacity-50 cursor-not-allowed"
            : ""
        }`}
      >
        التالي
        <ChevronLeft className="w-4 h-4" />
      </Button>
    </div>
  );
}

export default Pagination;
