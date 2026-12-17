"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  LuFilter,
  LuArrowUpDown,
  LuSearch,
  LuColumns3,
  LuRotateCcw,
  LuTrash2,
  LuX,
  LuUsers,
} from "react-icons/lu";
import { userFilterSchema } from "@/features/users/schemas/userFilter.schema";

const DEFAULT_USER_FILTERS = {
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

function sanitizeIntTyping(rawVal) {
  if (typeof rawVal !== "string") return "";
  return rawVal.replace(/[^\d]/g, "");
}

function sanitizeDateTyping(rawDate) {
  if (typeof rawDate !== "string") return "";
  return rawDate.slice(0, 10);
}

export default function UserFilterOption({
  totalCount = 0,
  filteredCount = null,
  selectedCount = 0,
  onBulkDelete,
  filters,
  onFiltersChange,
  onReset,
  roleOptions = [],
  statusOptions = [],
  minAvailableOrders = 0,
  maxAvailableOrders = 0,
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

    const handleOutside = (event) => {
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

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showColumnsMenu]);

  const parsed = userFilterSchema.safeParse(filters || {});
  const rawCurrent = parsed.success ? parsed.data : DEFAULT_USER_FILTERS;

  const validRoleSet = useMemo(
    () => new Set(roleOptions.filter((v) => typeof v === "string" && v)),
    [roleOptions]
  );
  const validStatusSet = useMemo(
    () => new Set(statusOptions.filter((v) => typeof v === "string" && v)),
    [statusOptions]
  );

  const current = {
    search: rawCurrent.search.slice(0, 100),
    filterBy: rawCurrent.filterBy,
    role: validRoleSet.has(rawCurrent.role) ? rawCurrent.role : "all",
    status: validStatusSet.has(rawCurrent.status) ? rawCurrent.status : "all",
    minOrders: sanitizeIntTyping(rawCurrent.minOrders),
    maxOrders: sanitizeIntTyping(rawCurrent.maxOrders),
    fromDate: sanitizeDateTyping(rawCurrent.fromDate),
    toDate: sanitizeDateTyping(rawCurrent.toDate),
    sortBy: rawCurrent.sortBy,
  };

  const safeTotal = Math.max(0, Number(totalCount) || 0);
  const safeFiltered =
    filteredCount === null || filteredCount === undefined
      ? safeTotal
      : Math.max(0, Number(filteredCount) || 0);

  // Orders range validation
  const minBoundOrders = Number(minAvailableOrders) || 0;
  const maxBoundOrders = Number(maxAvailableOrders) || 0;
  const minOrdNum =
    current.minOrders !== "" ? Number(current.minOrders) : null;
  const maxOrdNum =
    current.maxOrders !== "" ? Number(current.maxOrders) : null;

  const minOrdOut =
    minOrdNum !== null &&
    (minOrdNum < minBoundOrders || minOrdNum > maxBoundOrders);
  const maxOrdOut =
    maxOrdNum !== null &&
    (maxOrdNum < minBoundOrders || maxOrdNum > maxBoundOrders);
  const minOrdGtMaxOrd =
    minOrdNum !== null && maxOrdNum !== null && minOrdNum > maxOrdNum;
  const hasOrdersError = minOrdOut || maxOrdOut || minOrdGtMaxOrd;

  // Date range validation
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
      current.filterBy !== DEFAULT_USER_FILTERS.filterBy ||
      current.role !== DEFAULT_USER_FILTERS.role ||
      current.status !== DEFAULT_USER_FILTERS.status ||
      current.minOrders !== DEFAULT_USER_FILTERS.minOrders ||
      current.maxOrders !== DEFAULT_USER_FILTERS.maxOrders ||
      current.fromDate !== DEFAULT_USER_FILTERS.fromDate ||
      current.toDate !== DEFAULT_USER_FILTERS.toDate ||
      current.sortBy !== DEFAULT_USER_FILTERS.sortBy
    );
  }, [current]);

  const emitChange = (patch) => {
    if (typeof onFiltersChange === "function") {
      onFiltersChange({ ...DEFAULT_USER_FILTERS, ...current, ...patch });
    }
  };

  const handleFilterByChange = (nextMode) => {
    emitChange({
      filterBy: nextMode,
      role: "all",
      status: "all",
      minOrders: "",
      maxOrders: "",
      fromDate: "",
      toDate: "",
    });
  };

  return (
    <section
      aria-label="Users filter controls"
      className={`rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs space-y-3.5 ${className}`}
    >
      {/* Top Row */}
      <div className="flex flex-col gap-3 border-b border-slate-100 pb-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Users List
          </h2>
          <p className="text-xs text-slate-500">
            Filter, search, and manage registered accounts
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-3 py-1.5 text-xs font-semibold text-emerald-800 tabular-nums">
            <LuUsers className="h-4 w-4 text-emerald-600" />
            <span>
              Total Users:{" "}
              {hasChanges && safeFiltered !== safeTotal
                ? `${safeFiltered.toLocaleString("en-US")} / ${safeTotal.toLocaleString("en-US")}`
                : safeTotal.toLocaleString("en-US")}
            </span>
          </div>

          {selectedCount > 0 && typeof onBulkDelete === "function" && (
            <button
              type="button"
              onClick={onBulkDelete}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
            >
              <LuTrash2 className="h-3.5 w-3.5" />
              <span>Delete ({selectedCount.toLocaleString("en-US")})</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setShowColumnsMenu(false);
              onReset?.();
            }}
            disabled={!hasChanges}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <LuRotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Filter, Status, Sort | Search & Columns */}
      <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={current.filterBy}
            onChange={(e) => handleFilterByChange(e.target.value)}
            aria-label="Filter users by"
            className="h-9 rounded-xl border border-slate-300 bg-slate-50/80 px-3 text-xs font-semibold text-slate-800 transition focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
          >
            {roleOptions.length > 0 && <option value="role">By Role</option>}
            {statusOptions.length > 0 && (
              <option value="status">By Status</option>
            )}
            <option value="orders">By Orders</option>
            {(minAvailableDate || maxAvailableDate) && (
              <option value="createdAt">By Created Date</option>
            )}
          </select>

          {current.filterBy === "role" && (
            <select
              value={current.role}
              onChange={(e) => emitChange({ role: e.target.value })}
              aria-label="Select user role"
              className="h-9 min-w-[140px] rounded-xl border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 transition focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            >
              <option value="all">All Roles</option>
              {roleOptions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          )}

          {current.filterBy === "status" && (
            <select
              value={current.status}
              onChange={(e) => emitChange({ status: e.target.value })}
              aria-label="Select user status"
              className="h-9 min-w-[140px] rounded-xl border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 transition focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            >
              <option value="all">All Status</option>
              {statusOptions.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          )}

          {current.filterBy === "orders" && (
            <div className="flex flex-wrap items-center gap-1.5">
              <input
                type="text"
                inputMode="numeric"
                value={current.minOrders}
                onChange={(e) =>
                  emitChange({ minOrders: sanitizeIntTyping(e.target.value) })
                }
                placeholder={`Min (${minBoundOrders})`}
                aria-label="Minimum orders"
                className={`h-9 w-24 rounded-xl border px-2.5 text-xs tabular-nums transition focus:outline-none focus:ring-2 ${
                  minOrdOut || minOrdGtMaxOrd
                    ? "border-rose-500 bg-rose-50/50 text-rose-700 focus:ring-rose-500/20"
                    : "border-slate-300 bg-white text-slate-900 focus:border-emerald-600 focus:ring-emerald-600/20"
                }`}
              />
              <span className="text-xs text-slate-400">–</span>
              <input
                type="text"
                inputMode="numeric"
                value={current.maxOrders}
                onChange={(e) =>
                  emitChange({ maxOrders: sanitizeIntTyping(e.target.value) })
                }
                placeholder={`Max (${maxBoundOrders})`}
                aria-label="Maximum orders"
                className={`h-9 w-24 rounded-xl border px-2.5 text-xs tabular-nums transition focus:outline-none focus:ring-2 ${
                  maxOrdOut || minOrdGtMaxOrd
                    ? "border-rose-500 bg-rose-50/50 text-rose-700 focus:ring-rose-500/20"
                    : "border-slate-300 bg-white text-slate-900 focus:border-emerald-600 focus:ring-emerald-600/20"
                }`}
              />
            </div>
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
                aria-label="Created from date"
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
                aria-label="Created to date"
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

          <div className="relative inline-flex items-center">
            <LuArrowUpDown className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-500" />
            <select
              value={current.sortBy}
              onChange={(e) => emitChange({ sortBy: e.target.value })}
              aria-label="Sort users"
              className="h-9 rounded-xl border border-slate-300 bg-slate-50/70 pl-8 pr-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            >
              <option value="default">Sort By</option>
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="name_asc">Name (A–Z)</option>
              <option value="orders_desc">Most Orders</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative w-full sm:w-48 md:w-56">
            <LuSearch className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              maxLength={100}
              value={current.search}
              onChange={(e) => emitChange({ search: e.target.value })}
              placeholder="Search here..."
              aria-label="Search users"
              className="h-9 w-full rounded-xl border border-slate-300 bg-white pl-8 pr-7 text-xs text-slate-900 placeholder:text-slate-400 transition focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            />
            {current.search && (
              <button
                type="button"
                onClick={() => emitChange({ search: "" })}
                aria-label="Clear user search"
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
                aria-label="Toggle user table columns"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <LuColumns3 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Columns</span>
              </button>

              {showColumnsMenu && (
                <div className="absolute right-0 z-30 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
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
                        aria-label="Close columns"
                        className="rounded p-0.5 text-slate-400 hover:text-slate-700"
                      >
                        <LuX className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-1 max-h-60 space-y-0.5 overflow-y-auto">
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

      {hasOrdersError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
          {minOrdGtMaxOrd
            ? "Minimum orders cannot be greater than maximum orders."
            : `Orders must be between ${minBoundOrders} and ${maxBoundOrders}.`}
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