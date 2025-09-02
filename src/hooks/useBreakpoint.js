// src/hooks/useBreakpoint.js
import { useEffect, useState } from "react";

/**
 * Devuelve el nombre del breakpoint actual: 'base' | 'sm' | 'md' | 'lg' | 'xl'
 * Basado en los valores por defecto de Tailwind:
 * sm: 640px, md: 768px, lg: 1024px, xl: 1280px
 */
export default function useBreakpoint() {
  const queries = {
    sm: "(min-width: 640px)",
    md: "(min-width: 768px)",
    lg: "(min-width: 1024px)",
    xl: "(min-width: 1280px)",
  };

  const get = () => {
    if (typeof window === "undefined") return "base";
    if (window.matchMedia(queries.xl).matches) return "xl";
    if (window.matchMedia(queries.lg).matches) return "lg";
    if (window.matchMedia(queries.md).matches) return "md";
    if (window.matchMedia(queries.sm).matches) return "sm";
    return "base";
  };

  const [bp, setBp] = useState(get);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mqls = Object.values(queries).map(q => window.matchMedia(q));
    const onChange = () => setBp(get());
    mqls.forEach(mql => mql.addEventListener?.("change", onChange));
    return () => mqls.forEach(mql => mql.removeEventListener?.("change", onChange));
  }, []);

  return bp;
}
