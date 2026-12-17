"use client";

import React, { useEffect, useMemo } from "react";
import { LuRotateCcw, LuSearch } from "react-icons/lu";
import Pagination from "@/components/ui/Pagination";
import { useOrderCatalogStore } from "@/store/zustand/useOrderCatalogStore";

function getOrderStatusBadge(status) {
  switch (status) {
    case "Delivered":
      return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20";
    case "Shipped":
      return "bg-sky-50 text-sky-700 ring-1 ring-sky-600/20";
    case "Processing":
      return "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600/20";
    case "Cancelled":
      return "bg-rose-50 text-rose-700 ring-1 ring-rose-600/20";
    default:
      return "bg-amber-50 text-amber-700 ring-1 ring-amber-600/20";
  }
}

function formatOrderDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toISOString().slice(0, 10);
}

export default function OrdersTable({
  initialOrders = [],
  defaultPageSize = 10,
  className = "",
}) {
  const orders = useOrderCatalogStore((s) => s.orders);
  const searchQuery = useOrderCatalogStore((s) => s.searchQuery);
  const statusFilter = useOrderCatalogStore((s) => s.statusFilter);
  const currentPage = useOrderCatalogStore((s) => s.currentPage);
  const storeDefaultPageSize = useOrderCatalogStore((s) => s.defaultPageSize);
  const preferredPageSize = useOrderCatalogStore((s) => s.preferredPageSize);

  const setOrders = useOrderCatalogStore((s) => s.setOrders);
  const setSearchQuery = useOrderCatalogStore((s) => s.setSearchQuery);
  const setStatusFilter = useOrderCatalogStore((s) => s.setStatusFilter);
  const setCurrentPage = useOrderCatalogStore((s) => s.setCurrentPage);
  const setPreferredPageSize = useOrderCatalogStore((s) => s.setPreferredPageSize);
  const resetRowsPerPage = useOrderCatalogStore((s) => s.resetRowsPerPage);
  const resetOrderFilters = useOrderCatalogStore((s) => s.resetOrderFilters);

  useEffect(() => {
    if (Array.isArray(initialOrders) && initialOrders.length > 0) {
      setOrders(initialOrders);
    }
  }, [initialOrders, setOrders]);

  const filteredOrders = useMemo(() => {
    const q = (searchQuery || "").trim().toLowerCase();
    return orders.filter((ord) => {
      if (statusFilter !== "all" && ord.status !== statusFilter) return false;
      if (q) {
        const hay =
          `${ord.id} ${ord.customerName} ${ord.customerEmail || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [orders, searchQuery, statusFilter]);

  const effectivePageSize =
    filteredOrders.length > 0
      ? Math.min(preferredPageSize, filteredOrders.length)
      : preferredPageSize;

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOrders.length / effectivePageSize)
  );
  const safePage = Math.min(Math.max(1, currentPage), totalPages);

  useEffect(() => {
    if (currentPage !== safePage) {
      setCurrentPage(safePage);
    }
  }, [currentPage, safePage, setCurrentPage]);

  const paginatedOrders = useMemo(() => {
    const start = (safePage - 1) * effectivePageSize;
    return filteredOrders.slice(start, start + effectivePageSize);
  }, [filteredOrders, safePage, effectivePageSize]);

  const handleResetRowsPerPage = () => {
    if (typeof resetRowsPerPage === "function") {
      resetRowsPerPage();
    } else {
      setPreferredPageSize(storeDefaultPageSize ?? defaultPageSize);
      setCurrentPage(1);
    }
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Orders
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Showing{" "}
            <strong className="font-semibold text-slate-800 tabular-nums">
              {filteredOrders.length}
            </strong>{" "}
            of{" "}
            <strong className="font-semibold text-slate-800 tabular-nums">
              {orders.length}
            </strong>{" "}
            orders
          </p>
        </div>
      </div>

      {/* Search & Status Filter */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/90 bg-white p-3.5 sm:p-4 shadow-2xs sm:flex-row sm:items-center sm:justify-between">
        <div className="relative min-w-0 flex-1 sm:max-w-sm">
          <LuSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Order ID or customer..."
            className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50/60 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter orders by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 rounded-xl border border-slate-300 bg-slate-50/70 px-3 text-xs sm:text-sm font-medium text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
          >
            <option value="all">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>

          {(searchQuery || statusFilter !== "all") && (
            <button
              type="button"
              onClick={resetOrderFilters}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <LuRotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/90 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                <th className="px-4 py-3.5">Order ID</th>
                <th className="px-4 py-3.5">Customer</th>
                <th className="px-4 py-3.5">Items</th>
                <th className="px-4 py-3.5">Total</th>
                <th className="px-4 py-3.5">Payment</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5 text-right">Date</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm">
              {paginatedOrders.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-10 text-center text-sm text-slate-500"
                  >
                    No matching orders found.
                  </td>
                </tr>
              ) : (
                paginatedOrders.map((ord) => (
                  <tr
                    key={ord.id}
                    className="transition-colors hover:bg-slate-50/90"
                  >
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-bold text-slate-900">
                      {ord.id}
                    </td>

                    <td className="px-4 py-3.5">
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-900">
                          {ord.customerName}
                        </p>
                        {ord.customerEmail && (
                          <p className="truncate text-xs text-slate-500">
                            {ord.customerEmail}
                          </p>
                        )}
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold text-slate-700 tabular-nums">
                      {ord.itemsCount}
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5 text-xs font-bold text-slate-900 tabular-nums">
                      ${Number(ord.totalAmount).toFixed(2)}
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5 text-xs font-medium text-slate-600">
                      {ord.paymentStatus}
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getOrderStatusBadge(
                          ord.status
                        )}`}
                      >
                        {ord.status}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5 text-right text-xs text-slate-600 tabular-nums">
                      {formatOrderDate(ord.createdAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="space-y-2.5 md:hidden">
        {paginatedOrders.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
            No matching orders found.
          </div>
        ) : (
          paginatedOrders.map((ord) => (
            <div
              key={ord.id}
              className="rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-2xs space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-mono text-xs font-bold text-slate-900">
                    {ord.id}
                  </p>
                  <p className="text-sm font-semibold text-slate-800">
                    {ord.customerName}
                  </p>
                </div>

                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${getOrderStatusBadge(
                    ord.status
                  )}`}
                >
                  {ord.status}
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-xs text-slate-600 tabular-nums">
                <span>Items: {ord.itemsCount}</span>
                <span className="font-bold text-slate-900">
                  ${Number(ord.totalAmount).toFixed(2)}
                </span>
                <span>{formatOrderDate(ord.createdAt)}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {filteredOrders.length > 0 && (
        <Pagination
          totalItems={filteredOrders.length}
          page={safePage}
          pageSize={effectivePageSize}
          defaultPageSize={storeDefaultPageSize ?? defaultPageSize}
          idPrefix="orders-pagination"
          onPageChange={setCurrentPage}
          onPageSizeChange={(nextSize) => {
            setPreferredPageSize(nextSize);
            setCurrentPage(1);
          }}
          onResetRowsPerPage={handleResetRowsPerPage}
        />
      )}
    </div>
  );
}