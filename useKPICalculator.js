// useKPICalculator: computes all workforce KPIs using useMemo
import { useMemo } from "react";

export function useKPICalculator(employees) {
  const totalEmployees = useMemo(() => employees.length, [employees]);
  const activeEmployees = useMemo(() => employees.filter((e) => e.status === "Active").length, [employees]);
  const inactiveEmployees = useMemo(() => employees.filter((e) => e.status === "Inactive").length, [employees]);
  const attritionRate = useMemo(() => totalEmployees ? ((inactiveEmployees / totalEmployees) * 100).toFixed(1) : "0.0", [inactiveEmployees, totalEmployees]);
  const hiringRate = useMemo(() => totalEmployees ? ((activeEmployees / totalEmployees) * 100).toFixed(1) : "0.0", [activeEmployees, totalEmployees]);
  const skillCoverage = useMemo(() => new Set(employees.map((e) => e.skill)).size, [employees]);
  const avgSalary = useMemo(() => {
    if (!totalEmployees) return "0";
    return Math.round(employees.reduce((s, e) => s + (e.salary || 0), 0) / totalEmployees).toLocaleString();
  }, [employees, totalEmployees]);

  return { totalEmployees, activeEmployees, inactiveEmployees, attritionRate, hiringRate, skillCoverage, avgSalary };
}