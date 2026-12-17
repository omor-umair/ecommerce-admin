"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  LuFilter,
  LuArrowUpDown,
  LuSearch,
  LuColumns3,
  LuRotateCcw,
  LuX,
  LuPackage,
} from "react-icons/lu";

const ALLOWED_FILTER_BY = new Set([
  "category",
  "subCategory",
  "brand",
  "price",
  "sales",
  "stock",
  "rating",
  "status",
  "createdAt",
]);

const ALLOWED_SORT_BY = new Set([
  "default",
  "price_asc",
  "price_desc",
  "sales_desc",
  "rating_desc",
  "newest",
]);

export const DEFAULT_FILTERS = {
  search: "",
  filterBy: "category",
  category: "all",
  subCategory: "all",
  brand: "all",
  status: "all",
  minPrice: "",
  maxPrice: "",
  minSales: "",
  minStock: "",
  minRating: "",
  fromDate: "",
  toDate: "",
  sortBy: "default",
};

function sanitizeDecimalTyping(rawVal) {
  if (typeof rawVal !== "string") return "";
  const cleaned = rawVal.replace(/[^0-9.]/g, "");
  const parts = cleaned.split(".");
  if (parts.length <= 2) return cleaned;
  return `${parts[0]}.${parts.slice(1).join("")}`;
}

function sanitizeIntegerTyping(rawVal) {
  if (typeof rawVal !== "string") return "";
  return rawVal.replace(/[^\d]/g, "");
}

function sanitizeDateTyping(rawDate) {
  if (typeof rawDate !== "string") return "";
  return rawDate.slice(0, 10);
}

export default function FilterOption({
  totalCount = 0,
  filteredCount = null,
  itemLabel = "Products",
  filters,
  onFiltersChange,
  onReset,
  statusOptions = [],
  categoryOptions = [],
  subCategoryOptions = [],
  brandOptions = [],
  minAvailablePrice = 0,
  maxAvailablePrice = 0,
  minAvailableSales = 0,
  maxAvailableSales = 0,
  minAvailableStock = 0,
  maxAvailableStock = 0,
  minAvailableRating = 0,
  maxAvailableRating = 5,
  minAvailableDate = "",
  maxAvailableDate = "",
  columns = [],
  visibleColumns = {},
  onToggleColumn,
  onResetColumns,
  className = "",
}) {
  const [showColumnsMenu, setShowColumnsMenu] = useState(false);
  const columnsMenuRef = useRef(null);

  useEffect(() => {
    if (!showColumnsMenu) return;

    const handleOutsideClick = (event) => {
      if (
        columnsMenuRef.current &&
        !columnsMenuRef.current.contains(event.target)
      ) {
        setShowColumnsMenu(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowColumnsMenu(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showColumnsMenu]);

  const safeTotal = Math.max(0, Number(totalCount) || 0);
  const safeFiltered =
    filteredCount === null || filteredCount === undefined
      ? safeTotal
      : Math.max(0, Number(filteredCount) || 0);

  const validCategorySet = useMemo(
    () => new Set(categoryOptions.filter((v) => typeof v === "string" && v)),
    [categoryOptions]
  );
  const validSubCategorySet = useMemo(
    () =>
      new Set(subCategoryOptions.filter((v) => typeof v === "string" && v)),
    [subCategoryOptions]
  );
  const validBrandSet = useMemo(
    () => new Set(brandOptions.filter((v) => typeof v === "string" && v)),
    [brandOptions]
  );
  const validStatusSet = useMemo(
    () => new Set(statusOptions.filter((v) => typeof v === "string" && v)),
    [statusOptions]
  );

  const filterBy = ALLOWED_FILTER_BY.has(filters?.filterBy)
    ? filters.filterBy
    : "category";
  const category = validCategorySet.has(filters?.category)
    ? filters.category
    : "all";
  const subCategory = validSubCategorySet.has(filters?.subCategory)
    ? filters.subCategory
    : "all";
  const brand = validBrandSet.has(filters?.brand) ? filters.brand : "all";
  const status = validStatusSet.has(filters?.status) ? filters.status : "all";
  const sortBy = ALLOWED_SORT_BY.has(filters?.sortBy)
    ? filters.sortBy
    : "default";

  const current = {
    search:
      typeof filters?.search === "string" ? filters.search.slice(0, 100) : "",
    filterBy,
    category,
    subCategory,
    brand,
    status,
    minPrice:
      typeof filters?.minPrice === "string"
        ? sanitizeDecimalTyping(filters.minPrice)
        : "",
    maxPrice:
      typeof filters?.maxPrice === "string"
        ? sanitizeDecimalTyping(filters.maxPrice)
        : "",
    minSales:
      typeof filters?.minSales === "string"
        ? sanitizeIntegerTyping(filters.minSales)
        : "",
    minStock:
      typeof filters?.minStock === "string"
        ? sanitizeIntegerTyping(filters.minStock)
        : "",
    minRating:
      typeof filters?.minRating === "string"
        ? sanitizeDecimalTyping(filters.minRating)
        : "",
    fromDate: sanitizeDateTyping(filters?.fromDate || ""),
    toDate: sanitizeDateTyping(filters?.toDate || ""),
    sortBy,
  };

  // Price bounds validation
  const minBoundPrice = Number(minAvailablePrice) || 0;
  const maxBoundPrice = Number(maxAvailablePrice) || 0;
  const minPriceNum =
    current.minPrice !== "" && !Number.isNaN(Number(current.minPrice))
      ? Number(current.minPrice)
      : null;
  const maxPriceNum =
    current.maxPrice !== "" && !Number.isNaN(Number(current.maxPrice))
      ? Number(current.maxPrice)
      : null;

  const minPriceBelowMin = minPriceNum !== null && minPriceNum < minBoundPrice;
  const minPriceAboveMax = minPriceNum !== null && minPriceNum > maxBoundPrice;
  const maxPriceBelowMin = maxPriceNum !== null && maxPriceNum < minBoundPrice;
  const maxPriceAboveMax = maxPriceNum !== null && maxPriceNum > maxBoundPrice;
  const minGreaterThanMax =
    minPriceNum !== null && maxPriceNum !== null && minPriceNum > maxPriceNum;

  const hasPriceError =
    minPriceBelowMin ||
    minPriceAboveMax ||
    maxPriceBelowMin ||
    maxPriceAboveMax ||
    minGreaterThanMax;

  // Sales, Stock, Rating bounds validation
  const minBoundSales = Number(minAvailableSales) || 0;
  const maxBoundSales = Number(maxAvailableSales) || 0;
  const salesNum =
    current.minSales !== "" && !Number.isNaN(Number(current.minSales))
      ? Number(current.minSales)
      : null;
  const hasSalesError =
    salesNum !== null && (salesNum < minBoundSales || salesNum > maxBoundSales);

  const minBoundStock = Number(minAvailableStock) || 0;
  const maxBoundStock = Number(maxAvailableStock) || 0;
  const stockNum =
    current.minStock !== "" && !Number.isNaN(Number(current.minStock))
      ? Number(current.minStock)
      : null;
  const hasStockError =
    stockNum !== null && (stockNum < minBoundStock || stockNum > maxBoundStock);

  const minBoundRating = Number(minAvailableRating) || 0;
  const maxBoundRating = Number(maxAvailableRating) || 5;
  const ratingNum =
    current.minRating !== "" && !Number.isNaN(Number(current.minRating))
      ? Number(current.minRating)
      : null;
  const hasRatingError =
    ratingNum !== null &&
    (ratingNum < minBoundRating || ratingNum > maxBoundRating);

  // Date bounds validation
  const dateBelowMin =
    Boolean(current.fromDate) &&
    Boolean(minAvailableDate) &&
    current.fromDate < minAvailableDate;
  const dateAboveMax =
    Boolean(current.toDate) &&
    Boolean(maxAvailableDate) &&
    current.toDate > maxAvailableDate;
  const fromAfterTo =
    Boolean(current.fromDate) &&
    Boolean(current.toDate) &&
    current.fromDate > current.toDate;
  const hasDateError = dateBelowMin || dateAboveMax || fromAfterTo;

  const hasChanges = useMemo(() => {
    return (
      Boolean(current.search.trim()) ||
      current.filterBy !== DEFAULT_FILTERS.filterBy ||
      current.category !== DEFAULT_FILTERS.category ||
      current.subCategory !== DEFAULT_FILTERS.subCategory ||
      current.brand !== DEFAULT_FILTERS.brand ||
      current.status !== DEFAULT_FILTERS.status ||
      current.minPrice !== DEFAULT_FILTERS.minPrice ||
      current.maxPrice !== DEFAULT_FILTERS.maxPrice ||
      current.minSales !== DEFAULT_FILTERS.minSales ||
      current.minStock !== DEFAULT_FILTERS.minStock ||
      current.minRating !== DEFAULT_FILTERS.minRating ||
      current.fromDate !== DEFAULT_FILTERS.fromDate ||
      current.toDate !== DEFAULT_FILTERS.toDate ||
      current.sortBy !== DEFAULT_FILTERS.sortBy
    );
  }, [current]);

  const emitChange = (patch) => {
    if (typeof onFiltersChange === "function") {
      onFiltersChange({ ...DEFAULT_FILTERS, ...current, ...patch });
    }
  };

  const handleFilterByChange = (nextMode) => {
    const safeMode = ALLOWED_FILTER_BY.has(nextMode) ? nextMode : "category";
    emitChange({
      filterBy: safeMode,
      category: "all",
      subCategory: "all",
      brand: "all",
      status: "all",
      minPrice: "",
      maxPrice: "",
      minSales: "",
      minStock: "",
      minRating: "",
      fromDate: "",
      toDate: "",
    });
  };

  const handleResetAll = () => {
    setShowColumnsMenu(false);
    if (typeof onReset === "function") {
      onReset();
    }
  };

  return (
    <section
      aria-label="Filter controls"
      className={`rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs space-y-3.5 ${className}`}
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <h2 className="text-sm font-bold text-slate-900">Filter & Search</h2>
          <p className="text-xs text-slate-500">
            Data-driven filtering and sorting from live records
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-3 py-1.5 text-xs font-semibold text-emerald-800 tabular-nums">
            <LuPackage className="h-4 w-4 text-emerald-600" />
            <span>
              Total {itemLabel}:{" "}
              {hasChanges && safeFiltered !== safeTotal
                ? `${safeFiltered.toLocaleString("en-US")} / ${safeTotal.toLocaleString("en-US")}`
                : safeTotal.toLocaleString("en-US")}
            </span>
          </div>

          <button
            type="button"
            onClick={handleResetAll}
            disabled={!hasChanges}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <LuRotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Row */}
      <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={current.filterBy}
            onChange={(e) => handleFilterByChange(e.target.value)}
            aria-label="Filter by field"
            className="h-9 rounded-xl border border-slate-300 bg-slate-50/80 px-3 text-xs font-semibold text-slate-800 transition focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
          >
            {categoryOptions.length > 0 && (
              <option value="category">By Category</option>
            )}
            {subCategoryOptions.length > 0 && (
              <option value="subCategory">By Sub Category</option>
            )}
            {brandOptions.length > 0 && (
              <option value="brand">By Brand</option>
            )}
            <option value="price">By Price</option>
            <option value="sales">By Sales</option>
            <option value="stock">By Stock</option>
            <option value="rating">By Rating</option>
            {statusOptions.length > 0 && (
              <option value="status">By Status</option>
            )}
            {(minAvailableDate || maxAvailableDate) && (
              <option value="createdAt">By Created Date</option>
            )}
          </select>

          {current.filterBy === "category" && (
            <select
              value={current.category}
              onChange={(e) => emitChange({ category: e.target.value })}
              aria-label="Select category"
              className="h-9 min-w-[155px] rounded-xl border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 transition focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            >
              <option value="all">All Categories</option>
              {categoryOptions.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          )}

          {current.filterBy === "subCategory" && (
            <select
              value={current.subCategory}
              onChange={(e) => emitChange({ subCategory: e.target.value })}
              aria-label="Select sub category"
              className="h-9 min-w-[170px] rounded-xl border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 transition focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            >
              <option value="all">All Sub Categories</option>
              {subCategoryOptions.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          )}

          {current.filterBy === "brand" && (
            <select
              value={current.brand}
              onChange={(e) => emitChange({ brand: e.target.value })}
              aria-label="Select brand"
              className="h-9 min-w-[150px] rounded-xl border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 transition focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            >
              <option value="all">All Brands</option>
              {brandOptions.map((br) => (
                <option key={br} value={br}>
                  {br}
                </option>
              ))}
            </select>
          )}

          {current.filterBy === "price" && (
            <div className="flex flex-wrap items-center gap-1.5">
              <input
                type="text"
                inputMode="decimal"
                value={current.minPrice}
                onChange={(e) =>
                  emitChange({ minPrice: sanitizeDecimalTyping(e.target.value) })
                }
                placeholder={`Min (${minBoundPrice})`}
                aria-label="Minimum price"
                className={`h-9 w-28 rounded-xl border px-2.5 text-xs tabular-nums transition focus:outline-none focus:ring-2 ${
                  minPriceBelowMin || minPriceAboveMax || minGreaterThanMax
                    ? "border-rose-500 bg-rose-50/50 text-rose-700 focus:border-rose-500 focus:ring-rose-500/20"
                    : "border-slate-300 bg-white text-slate-900 focus:border-emerald-600 focus:ring-emerald-600/20"
                }`}
              />
              <span className="text-xs text-slate-400">–</span>
              <input
                type="text"
                inputMode="decimal"
                value={current.maxPrice}
                onChange={(e) =>
                  emitChange({ maxPrice: sanitizeDecimalTyping(e.target.value) })
                }
                placeholder={`Max (${maxBoundPrice})`}
                aria-label="Maximum price"
                className={`h-9 w-28 rounded-xl border px-2.5 text-xs tabular-nums transition focus:outline-none focus:ring-2 ${
                  maxPriceBelowMin || maxPriceAboveMax || minGreaterThanMax
                    ? "border-rose-500 bg-rose-50/50 text-rose-700 focus:border-rose-500 focus:ring-rose-500/20"
                    : "border-slate-300 bg-white text-slate-900 focus:border-emerald-600 focus:ring-emerald-600/20"
                }`}
              />
            </div>
          )}

          {current.filterBy === "sales" && (
            <input
              type="text"
              inputMode="numeric"
              value={current.minSales}
              onChange={(e) =>
                emitChange({ minSales: sanitizeIntegerTyping(e.target.value) })
              }
              placeholder={`Min Sales (${minBoundSales}–${maxBoundSales})`}
              aria-label="Minimum sales"
              className={`h-9 w-36 rounded-xl border px-2.5 text-xs tabular-nums transition focus:outline-none focus:ring-2 ${
                hasSalesError
                  ? "border-rose-500 bg-rose-50/50 text-rose-700 focus:border-rose-500 focus:ring-rose-500/20"
                  : "border-slate-300 bg-white text-slate-900 focus:border-emerald-600 focus:ring-emerald-600/20"
              }`}
            />
          )}

          {current.filterBy === "stock" && (
            <input
              type="text"
              inputMode="numeric"
              value={current.minStock}
              onChange={(e) =>
                emitChange({ minStock: sanitizeIntegerTyping(e.target.value) })
              }
              placeholder={`Min Stock (${minBoundStock}–${maxBoundStock})`}
              aria-label="Minimum stock"
              className={`h-9 w-36 rounded-xl border px-2.5 text-xs tabular-nums transition focus:outline-none focus:ring-2 ${
                hasStockError
                  ? "border-rose-500 bg-rose-50/50 text-rose-700 focus:border-rose-500 focus:ring-rose-500/20"
                  : "border-slate-300 bg-white text-slate-900 focus:border-emerald-600 focus:ring-emerald-600/20"
              }`}
            />
          )}

          {current.filterBy === "rating" && (
            <input
              type="text"
              inputMode="decimal"
              value={current.minRating}
              onChange={(e) =>
                emitChange({ minRating: sanitizeDecimalTyping(e.target.value) })
              }
              placeholder={`Min Rating (${minBoundRating}–${maxBoundRating})`}
              aria-label="Minimum rating"
              className={`h-9 w-36 rounded-xl border px-2.5 text-xs tabular-nums transition focus:outline-none focus:ring-2 ${
                hasRatingError
                  ? "border-rose-500 bg-rose-50/50 text-rose-700 focus:border-rose-500 focus:ring-rose-500/20"
                  : "border-slate-300 bg-white text-slate-900 focus:border-emerald-600 focus:ring-emerald-600/20"
              }`}
            />
          )}

          {current.filterBy === "createdAt" && (
            <div className="flex flex-wrap items-center gap-1.5">
              <input
                type="date"
                min={minAvailableDate || undefined}
                max={maxAvailableDate || undefined}
                value={current.fromDate}
                onChange={(e) =>
                  emitChange({ fromDate: sanitizeDateTyping(e.target.value) })
                }
                aria-label="From created date"
                className={`h-9 rounded-xl border px-2.5 text-xs focus:outline-none focus:ring-2 ${
                  dateBelowMin || fromAfterTo
                    ? "border-rose-500 bg-rose-50/50 text-rose-700 focus:ring-rose-500/20"
                    : "border-slate-300 bg-white text-slate-900 focus:border-emerald-600 focus:ring-emerald-600/20"
                }`}
              />
              <span className="text-xs text-slate-400">–</span>
              <input
                type="date"
                min={minAvailableDate || undefined}
                max={maxAvailableDate || undefined}
                value={current.toDate}
                onChange={(e) =>
                  emitChange({ toDate: sanitizeDateTyping(e.target.value) })
                }
                aria-label="To created date"
                className={`h-9 rounded-xl border px-2.5 text-xs focus:outline-none focus:ring-2 ${
                  dateAboveMax || fromAfterTo
                    ? "border-rose-500 bg-rose-50/50 text-rose-700 focus:ring-rose-500/20"
                    : "border-slate-300 bg-white text-slate-900 focus:border-emerald-600 focus:ring-emerald-600/20"
                }`}
              />
            </div>
          )}

          {statusOptions.length > 0 && current.filterBy !== "status" && (
            <div className="relative inline-flex items-center">
              <LuFilter className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-500" />
              <select
                value={current.status}
                onChange={(e) => emitChange({ status: e.target.value })}
                aria-label="Filter by status"
                className="h-9 rounded-xl border border-slate-300 bg-white pl-8 pr-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              >
                <option value="all">All Status</option>
                {statusOptions.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          )}

          {current.filterBy === "status" && statusOptions.length > 0 && (
            <select
              value={current.status}
              onChange={(e) => emitChange({ status: e.target.value })}
              aria-label="Select status"
              className="h-9 min-w-[145px] rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 transition focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            >
              <option value="all">All Status</option>
              {statusOptions.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          )}

          <div className="relative inline-flex items-center">
            <LuArrowUpDown className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-500" />
            <select
              value={current.sortBy}
              onChange={(e) => emitChange({ sortBy: e.target.value })}
              aria-label="Sort products"
              className="h-9 rounded-xl border border-slate-300 bg-slate-50/70 pl-8 pr-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            >
              <option value="default">Sort By</option>
              <option value="sales_desc">Top Sales</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating_desc">Highest Rating</option>
              <option value="newest">Newly Created</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative w-full sm:w-44 md:w-48">
            <LuSearch className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              maxLength={100}
              value={current.search}
              onChange={(e) => emitChange({ search: e.target.value })}
              placeholder="Search..."
              aria-label="Search products"
              className="h-9 w-full rounded-xl border border-slate-300 bg-white pl-8 pr-7 text-xs text-slate-900 placeholder:text-slate-400 transition focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            />
            {current.search && (
              <button
                type="button"
                onClick={() => emitChange({ search: "" })}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-700"
              >
                <LuX className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {columns.length > 0 && (
            <div ref={columnsMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setShowColumnsMenu((prev) => !prev)}
                aria-label="Toggle table columns"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <LuColumns3 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Columns</span>
              </button>

              {showColumnsMenu && (
                <div className="absolute right-0 z-30 mt-2 w-60 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                  <div className="flex items-center justify-between border-b border-slate-100 px-2 py-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Visible Columns
                    </span>
                    <div className="flex items-center gap-1">
                      {typeof onResetColumns === "function" && (
                        <button
                          type="button"
                          onClick={onResetColumns}
                          className="rounded px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 hover:bg-emerald-50"
                        >
                          Reset
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setShowColumnsMenu(false)}
                        aria-label="Close columns menu"
                        className="rounded p-0.5 text-slate-400 hover:text-slate-700"
                      >
                        <LuX className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-1 max-h-64 space-y-0.5 overflow-y-auto">
                    {columns.map((col) => {
                      const isChecked = col.required
                        ? true
                        : visibleColumns[col.key] !== false;
                      return (
                        <label
                          key={col.key}
                          className={`flex items-center justify-between rounded-lg px-2 py-1.5 text-xs ${
                            col.required
                              ? "cursor-not-allowed text-slate-400"
                              : "cursor-pointer text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              disabled={col.required}
                              onChange={() => onToggleColumn?.(col.key)}
                              className="h-3.5 w-3.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600/20 disabled:opacity-60"
                            />
                            <span>{col.label}</span>
                          </span>
                          {col.required && (
                            <span className="text-[10px] font-medium text-slate-400">
                              Required
                            </span>
                          )}
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {hasPriceError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
          {minGreaterThanMax
            ? "Minimum price cannot be greater than maximum price."
            : minPriceBelowMin || maxPriceBelowMin
            ? `Price cannot be lower than minimum available price (${minBoundPrice}).`
            : `Price cannot be higher than maximum available price (${maxBoundPrice}).`}
        </div>
      )}

      {hasSalesError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
          Sales value must be between {minBoundSales} and {maxBoundSales}.
        </div>
      )}

      {hasStockError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
          Stock value must be between {minBoundStock} and {maxBoundStock}.
        </div>
      )}

      {hasRatingError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
          Rating value must be between {minBoundRating} and {maxBoundRating}.
        </div>
      )}

      {hasDateError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
          {fromAfterTo
            ? "From Date cannot be after To Date."
            : dateBelowMin
            ? `Date cannot be earlier than ${minAvailableDate}.`
            : `Date cannot be later than ${maxAvailableDate}.`}
        </div>
      )}
    </section>
  );
}