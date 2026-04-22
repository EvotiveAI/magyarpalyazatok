"use client";

import { useEffect, useState } from "react";

/**
 * Returns true after the first client render. Useful when you need to
 * avoid SSR/CSR mismatch for client-only state (e.g. localStorage).
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
