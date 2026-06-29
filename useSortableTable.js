// useSortableTable: adds sortable column functionality to any data array
import { useState, useMemo, useCallback } from "react";

export function useSortableTable(data) {
  const [sortKey, setSortKey] = useState("name");
  const [sortDir, setSortDir] = useState("asc");

  const handleSort = useCallback((key) => {
    setSortKey((prev) => {
      if (prev === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
      else setSortDir("asc");
      return key;
    });
  }, []);

  const sortedData = useMemo(() =>
    [...data].sort((a, b) => {
      const av = sortKey === "salary" ? a[sortKey] : String(a[sortKey]).toLowerCase();
      const bv = sortKey === "salary" ? b[sortKey] : String(b[sortKey]).toLowerCase();
      return sortDir === "asc" ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
    }), [data, sortKey, sortDir]);

  return { sortedData, sortKey, sortDir, handleSort };
}