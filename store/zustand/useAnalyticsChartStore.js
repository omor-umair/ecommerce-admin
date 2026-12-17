"use client";

import { create } from "zustand";

const VALID_METRICS = new Set(["sales", "users"]);

export const useAnalyticsChartStore = create((set) => ({
  activeMetric: "sales", // "sales" | "users"
  hoveredIndex: null,

  setActiveMetric: (metric) => {
    if (!VALID_METRICS.has(metric)) return;
    set({ activeMetric: metric, hoveredIndex: null });
  },

  setHoveredIndex: (index) => {
    if (index === null || index === undefined) {
      set({ hoveredIndex: null });
      return;
    }
    const num = Number(index);
    if (!Number.isSafeInteger(num) || num < 0) return;
    set({ hoveredIndex: num });
  },

  resetChartState: () =>
    set({
      activeMetric: "sales",
      hoveredIndex: null,
    }),
}));