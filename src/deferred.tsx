"use client";
import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
const Motion = dynamic(() => import("./motion"), { ssr: false });
export default function Deferred() {
  const [ready, set] = useState(false);
  useEffect(() => {
    if (
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !matchMedia("(hover: hover)").matches
    )
      return;
    if (window.requestIdleCallback) {
      const id = window.requestIdleCallback(() => set(true), { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(() => set(true), 500);
    return () => clearTimeout(t);
  }, []);
  return ready ? <Motion /> : null;
}
