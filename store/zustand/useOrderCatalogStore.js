"use client";

import { create } from "zustand";

const VALID_STATUS_FILTERS = new Set([
  "all",
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
]);

export const useOrderCatalogStore = create((set, get) => ({
  orders: [],
  searchQuery: "",
  statusFilter: "all",
  currentPage: 1,
  defaultPageSize: 10,
  preferredPageSize: 10,

  setOrders: (list) =>
    set({
      orders: Array.isArray(list) ? list : [],
    }),

  setSearchQuery: (q) =>
    set({
      searchQuery: typeof q === "string" ? q : "",
      currentPage: 1,
    }),

  setStatusFilter: (status) =>
    set({
      statusFilter: VALID_STATUS_FILTERS.has(status) ? status : "all",
      currentPage: 1,
    }),

  setCurrentPage: (page) => {
    const num = Number(page);
    if (!Number.isSafeInteger(num) || num < 1) return;
    set({ currentPage: num });
  },

  setPreferredPageSize: (size) => {
    const num = Number(size);
    if (!Number.isSafeInteger(num) || num < 1) return;
    set({ preferredPageSize: num, currentPage: 1 });
  },

  resetRowsPerPage: () =>
    set({
      preferredPageSize: get().defaultPageSize,
      currentPage: 1,
    }),

  resetOrderFilters: () =>
    set({
      searchQuery: "",
      statusFilter: "all",
      currentPage: 1,
    }),
}));