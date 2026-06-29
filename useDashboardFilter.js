// useDashboardFilter: manages department, location, and status filters
import { useState, useCallback, useMemo } from "react";

export function useDashboardFilter(employees) {
  const [department, setDepartment] = useState("All");
  const [location, setLocation] = useState("All");
  const [status, setStatus] = useState("All");

  const resetFilters = useCallback(() => {
    setDepartment("All");
    setLocation("All");
    setStatus("All");
  }, []);

  const departments = useMemo(() => ["All", ...new Set(employees.map((e) => e.department))], [employees]);
  const locations = useMemo(() => ["All", ...new Set(employees.map((e) => e.location))], [employees]);

  const applyFilters = useCallback((list) =>
    list.filter((emp) =>
      (department === "All" || emp.department === department) &&
      (location === "All" || emp.location === location) &&
      (status === "All" || emp.status === status)
    ), [department, location, status]);

  return { department, location, status, setDepartment, setLocation, setStatus, resetFilters, applyFilters, departments, locations };
}