// useEmployeeSearch: manages search by employee name and ID
import { useState, useCallback, useMemo } from "react";

export function useEmployeeSearch(employees) {
  const [searchName, setSearchName] = useState("");
  const [searchId, setSearchId] = useState("");

  const updateSearchName = useCallback((val) => setSearchName(val), []);
  const updateSearchId = useCallback((val) => setSearchId(val), []);
  const resetSearch = useCallback(() => { setSearchName(""); setSearchId(""); }, []);

  const filteredBySearch = useMemo(() =>
    employees.filter((emp) =>
      emp.name.toLowerCase().includes(searchName.toLowerCase()) &&
      emp.id.toLowerCase().includes(searchId.toLowerCase())
    ), [employees, searchName, searchId]);

  return { searchName, searchId, updateSearchName, updateSearchId, resetSearch, filteredBySearch };
}