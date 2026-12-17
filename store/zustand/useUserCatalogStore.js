"use client";

import { create } from "zustand";

const MIN_PAGE_SIZE = 1;
const MAX_PAGE_SIZE = 500;

export const INITIAL_USER_FILTERS = {
  search: "",
  filterBy: "role",
  role: "all",
  status: "all",
  minOrders: "",
  maxOrders: "",
  fromDate: "",
  toDate: "",
  sortBy: "default",
};

function clampSize(value, fallback = 10) {
  const num = Number(value);
  if (!Number.isSafeInteger(num) || num < MIN_PAGE_SIZE) return fallback;
  return Math.min(num, MAX_PAGE_SIZE);
}

export const useUserCatalogStore = create((set) => ({
  filters: { ...INITIAL_USER_FILTERS },
  currentPage: 1,
  defaultPageSize: 10,
  preferredPageSize: 10,
  selectedIds: [],

  initUserDefaults: (defaultSize = 10) => {
    const safeDefault = clampSize(defaultSize, 10);
    set({
      defaultPageSize: safeDefault,
      preferredPageSize: safeDefault,
      currentPage: 1,
      filters: { ...INITIAL_USER_FILTERS },
      selectedIds: [],
    });
  },

  setFilters: (nextFilters) =>
    set((state) => ({
      filters:
        typeof nextFilters === "function"
          ? nextFilters(state.filters)
          : { ...INITIAL_USER_FILTERS, ...nextFilters },
      currentPage: 1,
    })),

  setCurrentPage: (page) => {
    const num = Number(page);
    if (!Number.isSafeInteger(num) || num < 1) return;
    set({ currentPage: num });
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

  resetAllUserState: () =>
    set((state) => ({
      filters: { ...INITIAL_USER_FILTERS },
      currentPage: 1,
      preferredPageSize: state.defaultPageSize,
      selectedIds: [],
    })),

  toggleSelectUser: (id) =>
    set((state) => ({
      selectedIds: state.selectedIds.includes(id)
        ? state.selectedIds.filter((item) => item !== id)
        : [...state.selectedIds, id],
    })),

  setSelectedIds: (ids) =>
    set({
      selectedIds: Array.isArray(ids) ? ids : [],
    }),
}));