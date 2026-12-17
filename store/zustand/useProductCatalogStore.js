"use client";

import { create } from "zustand";

const MIN_PAGE_SIZE = 1;
const MAX_PAGE_SIZE = 500;
const MAX_PAGE = 100000;

export const INITIAL_CATALOG_FILTERS = Object.freeze({
  search: "",
  filterBy: "category", // "category" | "subCategory" | "brand" | "sales" | "stock" | "rating" | "discount"
  category: "all",
  subCategory: "all",
  brand: "all",
  status: "all",
  minPrice: "",
  maxPrice: "",
  minSales: "",
  minStock: "",
  minRating: "",
  minDiscount: "", // ✅ নতুন: ডিসকাউন্ট দিয়ে ফিল্টারের জন্য
  fromDate: "",
  toDate: "",
  sortBy: "default",
});

const ALLOWED_FILTER_KEYS = new Set(Object.keys(INITIAL_CATALOG_FILTERS));

function clampSize(value, fallback = 10) {
  const num = Number(value);
  if (!Number.isSafeInteger(num) || num < MIN_PAGE_SIZE) return fallback;
  return Math.min(num, MAX_PAGE_SIZE);
}

function sanitizeFilterPatch(patch) {
  if (!patch || typeof patch !== "object") return {};
  const clean = {};
  for (const [key, val] of Object.entries(patch)) {
    if (!ALLOWED_FILTER_KEYS.has(key)) continue;
    if (key === "search") {
      clean[key] = typeof val === "string" ? val.slice(0, 100) : "";
    } else if (typeof val === "string" || typeof val === "number") {
      clean[key] = String(val);
    }
  }
  return clean;
}

function normalizeIds(ids) {
  if (!Array.isArray(ids)) return [];
  const seen = new Set();
  for (const id of ids) {
    if (typeof id === "string" && id.trim()) {
      seen.add(id.trim());
    } else if (typeof id === "number" && Number.isSafeInteger(id)) {
      seen.add(String(id));
    }
  }
  return Array.from(seen);
}

export const useProductCatalogStore = create((set) => ({
  filters: { ...INITIAL_CATALOG_FILTERS },
  currentPage: 1,
  defaultPageSize: 10,
  preferredPageSize: 10,
  selectedIds: [],

  initCatalogDefaults: (defaultSize = 10) => {
    const safeDefault = clampSize(defaultSize, 10);
    set({
      defaultPageSize: safeDefault,
      preferredPageSize: safeDefault,
      currentPage: 1,
      filters: { ...INITIAL_CATALOG_FILTERS },
      selectedIds: [],
    });
  },

  setFilters: (nextFilters) =>
    set((state) => {
      const resolved =
        typeof nextFilters === "function"
          ? nextFilters(state.filters)
          : nextFilters;
      return {
        filters: {
          ...INITIAL_CATALOG_FILTERS,
          ...sanitizeFilterPatch(resolved),
        },
        currentPage: 1,
      };
    }),

  patchFilters: (patch) =>
    set((state) => ({
      filters: {
        ...state.filters,
        ...sanitizeFilterPatch(patch),
      },
      currentPage: 1,
    })),

  setCurrentPage: (page) => {
    const num = Number(page);
    if (!Number.isSafeInteger(num) || num < 1) return;
    set({ currentPage: Math.min(num, MAX_PAGE) });
  },

  setPreferredPageSize: (size) => {
    const num = Number(size);
    if (!Number.isSafeInteger(num) || num < MIN_PAGE_SIZE) return;
    set({
      preferredPageSize: Math.min(num, MAX_PAGE_SIZE),
      currentPage: 1,
    });
  },

  resetRowsPerPage: () =>
    set((state) => ({
      preferredPageSize: state.defaultPageSize,
      currentPage: 1,
    })),

  resetAllCatalogState: () =>
    set((state) => ({
      filters: { ...INITIAL_CATALOG_FILTERS },
      currentPage: 1,
      preferredPageSize: state.defaultPageSize,
      selectedIds: [],
    })),

  toggleSelectRow: (id) =>
    set((state) => {
      const normalizedId =
        typeof id === "string"
          ? id.trim()
          : typeof id === "number" && Number.isSafeInteger(id)
          ? String(id)
          : "";
      if (!normalizedId) return state;

      const exists = state.selectedIds.includes(normalizedId);
      return {
        selectedIds: exists
          ? state.selectedIds.filter((item) => item !== normalizedId)
          : [...state.selectedIds, normalizedId],
      };
    }),

  setSelectedIds: (ids) =>
    set({
      selectedIds: normalizeIds(ids),
    }),
}));