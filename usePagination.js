// usePagination: handles page navigation and data slicing
import { useState, useMemo, useCallback } from "react";

export function usePagination(data, itemsPerPage = 5) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = useMemo(() => Math.max(1, Math.ceil(data.length / itemsPerPage)), [data.length, itemsPerPage]);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return data.slice(start, start + itemsPerPage);
  }, [data, currentPage, itemsPerPage]);

  const nextPage = useCallback(() => setCurrentPage((p) => Math.min(p + 1, totalPages)), [totalPages]);
  const prevPage = useCallback(() => setCurrentPage((p) => Math.max(p - 1, 1)), []);
  const resetPage = useCallback(() => setCurrentPage(1), []);

  return { currentPage, totalPages, paginatedData, nextPage, prevPage, resetPage };
}