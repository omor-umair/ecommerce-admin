"use client";

import React, { useEffect, useMemo } from "react";
import Link from "next/link";
import {
  LuFolder,
  LuPlus,
  LuRotateCcw,
  LuSearch,
  LuTrash2,
  LuPencil, // ✅ Edit বাটনের জন্য আইকন যোগ করা হলো
} from "react-icons/lu";
import Pagination from "@/components/ui/Pagination";
import { useCategoryCatalogStore } from "@/store/zustand/useCategoryCatalogStore";
import { removeCategoryRecord } from "@/features/dashboard/aip/categoryService";

function getStatusBadge(status) {
  if (status === "Inactive") {
    return "bg-amber-50 text-amber-700 ring-1 ring-amber-600/20";
  }
  return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20";
}

export default function AllCategoriesTable({
  initialCategories = [],
  defaultPageSize = 10,
  className = "",
}) {
  // console.log(initialCategories)
  const categories = useCategoryCatalogStore((s) => s.categories);
  const searchQuery = useCategoryCatalogStore((s) => s.searchQuery);
  // console.log(searchQuery)
  const statusFilter = useCategoryCatalogStore((s) => s.statusFilter);
  const currentPage = useCategoryCatalogStore((s) => s.currentPage);
  const storeDefaultPageSize = useCategoryCatalogStore((s) => s.defaultPageSize);
  const preferredPageSize = useCategoryCatalogStore((s) => s.preferredPageSize);

  const setCategories = useCategoryCatalogStore((s) => s.setCategories);
  const deleteCategoryLocal = useCategoryCatalogStore(
    (s) => s.deleteCategoryLocal
  );
  const setSearchQuery = useCategoryCatalogStore((s) => s.setSearchQuery);
  const setStatusFilter = useCategoryCatalogStore((s) => s.setStatusFilter);
  const setCurrentPage = useCategoryCatalogStore((s) => s.setCurrentPage);
  const setPreferredPageSize = useCategoryCatalogStore(
    (s) => s.setPreferredPageSize
  );
  const resetRowsPerPage = useCategoryCatalogStore((s) => s.resetRowsPerPage);
  const resetCatalogFilters = useCategoryCatalogStore(
    (s) => s.resetCatalogFilters
  );

  useEffect(() => {
    if (Array.isArray(initialCategories) && initialCategories.length > 0) {
      setCategories(initialCategories);
    }
  }, [initialCategories, setCategories]);

  const filteredCategories = useMemo(() => {
    const q = (searchQuery || "").trim().toLowerCase();
    return categories.filter((cat) => {
      if (statusFilter !== "all" && cat.status !== statusFilter) return false;
      if (q) {
        const hay =
          `${cat.name} ${cat.slug} ${cat.description || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [categories, searchQuery, statusFilter]);

  const effectivePageSize =
    filteredCategories.length > 0
      ? Math.min(preferredPageSize, filteredCategories.length)
      : preferredPageSize;

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCategories.length / effectivePageSize)
  );
  const safePage = Math.min(Math.max(1, currentPage), totalPages);

  useEffect(() => {
    if (currentPage !== safePage) {
      setCurrentPage(safePage);
    }
  }, [currentPage, safePage, setCurrentPage]);

  const paginatedCategories = useMemo(() => {
    const start = (safePage - 1) * effectivePageSize;
    return filteredCategories.slice(start, start + effectivePageSize);
  }, [filteredCategories, safePage, effectivePageSize]);

  const handleResetRowsPerPage = () => {
    if (typeof resetRowsPerPage === "function") {
      resetRowsPerPage();
    } else {
      setPreferredPageSize(storeDefaultPageSize ?? defaultPageSize);
      setCurrentPage(1);
    }
  };

  const handleDelete = async (id) => {
    deleteCategoryLocal(id);
    try {
      await removeCategoryRecord(id);
    } catch {
      // Optional error hook
    }
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            All Categories
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Showing{" "}
            <strong className="font-semibold text-slate-800 tabular-nums">
              {filteredCategories.length}
            </strong>{" "}
            of{" "}
            <strong className="font-semibold text-slate-800 tabular-nums">
              {categories.length}
            </strong>{" "}
            categories
          </p>
        </div>

        <Link
          href="/category/add"
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 text-xs sm:text-sm font-semibold text-white shadow-2xs transition hover:bg-emerald-700"
        >
          <LuPlus className="h-4 w-4" />
          <span>Add Category</span>
        </Link>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/90 bg-white p-3.5 sm:p-4 shadow-2xs sm:flex-row sm:items-center sm:justify-between">
        <div className="relative min-w-0 flex-1 sm:max-w-sm">
          <LuSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name or slug..."
            className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50/60 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter categories by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 rounded-xl border border-slate-300 bg-slate-50/70 px-3 text-xs sm:text-sm font-medium text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
          >
            <option value="all">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          {(searchQuery || statusFilter !== "all") && (
            <button
              type="button"
              onClick={resetCatalogFilters}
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
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/90 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">Slug</th>
                <th className="px-4 py-3.5">Products</th>
                <th className="px-4 py-3.5">Order</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm">
              {paginatedCategories.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-10 text-center text-sm text-slate-500"
                  >
                    No matching categories found.
                  </td>
                </tr>
              ) : (
                paginatedCategories.map((cat) => (
                  <tr
                    key={cat.id}
                    className="transition-colors hover:bg-slate-50/90"
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        {cat?.image ? (
                          <img
    src={cat?.image}
    alt={cat?.name}
    className="h-10 w-10 shrink-0 rounded-xl border border-slate-200 object-cover"
  />
                        ) : (
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                            <LuFolder className="h-4 w-4" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-slate-900">
                            {cat.name}
                          </p>
                          {cat.description && (
                            <p className="max-w-md truncate text-xs text-slate-500">
                              {cat.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-slate-600">
                      {cat.slug}
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold text-slate-800 tabular-nums">
                      {cat.productCount.toLocaleString("en-US")}
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-slate-600 tabular-nums">
                      #{cat.sortOrder}
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusBadge(
                          cat.status
                        )}`}
                      >
                        {cat.status}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5 text-right">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <Link
                          href={`/category/edit/${cat.id}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-700 transition hover:bg-emerald-600 hover:border-emerald-600 hover:text-white"
                        >
                          <LuPencil className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(cat.id)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-rose-200 bg-rose-50/60 px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wide text-rose-600 transition hover:bg-rose-600 hover:text-white"
                        >
                          <LuTrash2 className="h-3.5 w-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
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
        {paginatedCategories.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
            No matching categories found.
          </div>
        ) : (
          paginatedCategories.map((cat) => (
            <div
              key={cat.id}
              className="rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-2xs space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="h-10 w-10 shrink-0 rounded-xl border border-slate-200 object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                      <LuFolder className="h-4 w-4" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900">
                      {cat.name}
                    </p>
                    <p className="truncate font-mono text-[11px] text-slate-500">
                      {cat.slug}
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center justify-end gap-1.5">
                  <Link
                    href={`/category/edit/${cat.id}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-700 transition hover:bg-emerald-600 hover:border-emerald-600 hover:text-white"
                  >
                    <LuPencil className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDelete(cat.id)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-rose-200 bg-rose-50/60 px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wide text-rose-600 transition hover:bg-rose-600 hover:text-white"
                  >
                    <LuTrash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-xs text-slate-600">
                <span className="tabular-nums">
                  Products: <strong>{cat.productCount}</strong>
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${getStatusBadge(
                    cat.status
                  )}`}
                >
                  {cat.status}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {filteredCategories.length > 0 && (
        <Pagination
          totalItems={filteredCategories.length}
          page={safePage}
          pageSize={effectivePageSize}
          defaultPageSize={storeDefaultPageSize ?? defaultPageSize}
          idPrefix="categories-pagination"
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