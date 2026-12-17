"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LuPencil,
  LuEye,
  LuTrash2,
  LuStar,
  LuPackage,
  LuMail,
  LuPhone,
  LuCalendar,
  LuRotateCcw,
} from "react-icons/lu";
import FilterOption from "@/components/ui/FilterOption";
import Pagination from "@/components/ui/Pagination";
import { useProductCatalogStore } from "@/store/zustand/useProductCatalogStore";
import { deleteProductById } from "@/features/dashboard/aip/deleteProductService";

function getStatusBadgeStyle(status) {
  if (status === "Out of Stock") {
    return "bg-rose-50 text-rose-700 ring-1 ring-rose-600/20";
  }
  if (status === "Low Stock") {
    return "bg-amber-50 text-amber-700 ring-1 ring-amber-600/20";
  }
  return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20";
}

function formatMoney(amount, currency = "BDT") {
  const num = Number(amount);
  const safe = Number.isFinite(num) ? num : 0;
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(safe);
  } catch {
    return `${currency} ${safe.toFixed(2)}`;
  }
}

function formatDateDisplay(isoDate) {
  if (!isoDate) return "—";
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}

function StarRating({ rating = 0 }) {
  const val = Math.min(5, Math.max(0, Number(rating) || 0));
  const filled = Math.round(val);

  return (
    <div
      className="inline-flex items-center gap-1"
      aria-label={`Rating ${val.toFixed(1)} out of 5`}
    >
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <LuStar
            key={n}
            className={`h-3.5 w-3.5 ${
              n <= filled
                ? "fill-amber-400 text-amber-400"
                : "text-slate-300"
            }`}
          />
        ))}
      </div>
      <span className="text-xs font-semibold text-slate-700 tabular-nums">
        {val.toFixed(1)}
      </span>
    </div>
  );
}

export default function ProductTable({
  products = [],
  currency = "BDT",
  filterMeta = {},
  onDeleteProduct,
  defaultPageSize = 10,
}) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState(null);

  const filters = useProductCatalogStore((s) => s.filters);
  const currentPage = useProductCatalogStore((s) => s.currentPage);
  const preferredPageSize = useProductCatalogStore((s) => s.preferredPageSize);
  const selectedIds = useProductCatalogStore((s) => s.selectedIds);
  const initCatalogDefaults = useProductCatalogStore(
    (s) => s.initCatalogDefaults
  );
  const setFilters = useProductCatalogStore((s) => s.setFilters);
  const setCurrentPage = useProductCatalogStore((s) => s.setCurrentPage);
  const resetAllCatalogState = useProductCatalogStore(
    (s) => s.resetAllCatalogState
  );
  const toggleSelectRow = useProductCatalogStore((s) => s.toggleSelectRow);
  const setSelectedIds = useProductCatalogStore((s) => s.setSelectedIds);
  const setPreferredPageSize = useProductCatalogStore((s) => s.setPreferredPageSize);
  const resetRowsPerPage = useProductCatalogStore((s) => s.resetRowsPerPage);

  const handleResetRowsPerPage = () => {
    if (typeof resetRowsPerPage === "function") {
      resetRowsPerPage();
    } else {
      setPreferredPageSize(defaultPageSize);
      setCurrentPage(1);
    }
  };

  useEffect(() => {
    initCatalogDefaults(defaultPageSize);
  }, [defaultPageSize, initCatalogDefaults]);

  const columns = useMemo(() => {
    if (
      Array.isArray(filterMeta?.availableColumns) &&
      filterMeta.availableColumns.length > 0
    ) {
      return filterMeta.availableColumns;
    }
    return [
      { key: "product", label: "Product", required: true },
      { key: "category", label: "Category", required: false },
      { key: "subCategory", label: "Sub Category", required: false },
      { key: "brand", label: "Brand", required: false },
      { key: "price", label: "Price", required: false },
      { key: "sales", label: "Sales", required: false },
      { key: "stock", label: "Stock", required: false },
      { key: "rating", label: "Rating", required: false },
      { key: "status", label: "Status", required: false },
      { key: "createdAt", label: "Created Date", required: false },
    ];
  }, [filterMeta]);

  const [visibleColumns, setVisibleColumns] = useState(() => {
    const map = {};
    for (const col of columns) {
      map[col.key] = col.key !== "brand";
    }
    return map;
  });

  useEffect(() => {
    setVisibleColumns((prev) => {
      const next = { ...prev };
      for (const col of columns) {
        if (next[col.key] === undefined) {
          next[col.key] = col.key !== "brand";
        }
      }
      return next;
    });
  }, [columns]);

  const categoryOptions = useMemo(() => {
    if (Array.isArray(filterMeta?.categories)) return filterMeta.categories;
    return Array.from(
      new Set(products.map((p) => p.category).filter(Boolean))
    );
  }, [filterMeta, products]);

  const subCategoryOptions = useMemo(() => {
    if (Array.isArray(filterMeta?.subCategories))
      return filterMeta.subCategories;
    return Array.from(
      new Set(products.map((p) => p.subCategory).filter(Boolean))
    );
  }, [filterMeta, products]);

  const brandOptions = useMemo(() => {
    if (Array.isArray(filterMeta?.brands)) return filterMeta.brands;
    return Array.from(new Set(products.map((p) => p.brand).filter(Boolean)));
  }, [filterMeta, products]);

  const statusOptions = useMemo(() => {
    if (Array.isArray(filterMeta?.statuses)) return filterMeta.statuses;
    return Array.from(new Set(products.map((p) => p.status).filter(Boolean)));
  }, [filterMeta, products]);

  const filteredList = useMemo(() => {
    const q = (filters.search || "").trim().toLowerCase();

    const minBoundPrice = Number(filterMeta?.minAvailablePrice) || 0;
    const maxBoundPrice = Number(filterMeta?.maxAvailablePrice) || 0;

    const minP =
      filters.minPrice !== "" && !Number.isNaN(Number(filters.minPrice))
        ? Number(filters.minPrice)
        : null;
    const maxP =
      filters.maxPrice !== "" && !Number.isNaN(Number(filters.maxPrice))
        ? Number(filters.maxPrice)
        : null;

    const hasInvalidPrice =
      (minP !== null && (minP < minBoundPrice || minP > maxBoundPrice)) ||
      (maxP !== null && (maxP < minBoundPrice || maxP > maxBoundPrice)) ||
      (minP !== null && maxP !== null && minP > maxP);

    const hasInvalidDate =
      (Boolean(filters.fromDate) &&
        Boolean(filterMeta?.minAvailableDate) &&
        filters.fromDate < filterMeta.minAvailableDate) ||
      (Boolean(filters.toDate) &&
        Boolean(filterMeta?.maxAvailableDate) &&
        filters.toDate > filterMeta.maxAvailableDate) ||
      (Boolean(filters.fromDate) &&
        Boolean(filters.toDate) &&
        filters.fromDate > filters.toDate);

    const matched = products.filter((item) => {
      if (
        filters.status &&
        filters.status !== "all" &&
        item.status !== filters.status
      ) {
        return false;
      }

      if (filters.filterBy === "category") {
        if (filters.category !== "all" && item.category !== filters.category) {
          return false;
        }
      } else if (filters.filterBy === "subCategory") {
        if (
          filters.subCategory !== "all" &&
          item.subCategory !== filters.subCategory
        ) {
          return false;
        }
      } else if (filters.filterBy === "brand") {
        if (filters.brand !== "all" && item.brand !== filters.brand) {
          return false;
        }
      } else if (filters.filterBy === "sales") {
        if (filters.minSales !== "") {
          const minS = Number(filters.minSales);
          if (Number.isFinite(minS) && (Number(item.salesCount) || 0) < minS) {
            return false;
          }
        }
      } else if (filters.filterBy === "stock") {
        if (filters.minStock !== "") {
          const minSt = Number(filters.minStock);
          if (Number.isFinite(minSt) && (Number(item.stock) || 0) < minSt) {
            return false;
          }
        }
      } else if (filters.filterBy === "rating") {
        if (filters.minRating !== "") {
          const minR = Number(filters.minRating);
          if (Number.isFinite(minR) && (Number(item.rating) || 0) < minR) {
            return false;
          }
        }
      } else if (filters.filterBy === "discount") {
        if (filters.minDiscount !== "") {
          const minD = Number(filters.minDiscount);
          if (
            Number.isFinite(minD) &&
            (Number(item.discount ?? item.discountPercent) || 0) < minD
          ) {
            return false;
          }
        }
      }

      if (!hasInvalidPrice) {
        const itemPrice = Number(item.price) || 0;
        if (minP !== null && itemPrice < minP) return false;
        if (maxP !== null && itemPrice > maxP) return false;
      }

      if (!hasInvalidDate) {
        const itemDate =
          item.createdDate ||
          (item.createdAt
            ? new Date(item.createdAt).toISOString().slice(0, 10)
            : "");
        if (filters.fromDate && itemDate && itemDate < filters.fromDate) {
          return false;
        }
        if (filters.toDate && itemDate && itemDate > filters.toDate) {
          return false;
        }
      }

      if (q) {
        const searchable = `${item.title || item.name || ""} ${
          item.brand || ""
        } ${item.sku || ""} ${item.category || ""} ${
          item.subCategory || ""
        }`.toLowerCase();
        if (!searchable.includes(q)) return false;
      }

      return true;
    });

    if (filters.sortBy === "price_asc") {
      return [...matched].sort(
        (a, b) => (Number(a.price) || 0) - (Number(b.price) || 0)
      );
    }
    if (filters.sortBy === "price_desc") {
      return [...matched].sort(
        (a, b) => (Number(b.price) || 0) - (Number(a.price) || 0)
      );
    }
    if (filters.sortBy === "sales_desc") {
      return [...matched].sort(
        (a, b) => (Number(b.salesCount) || 0) - (Number(a.salesCount) || 0)
      );
    }
    if (filters.sortBy === "rating_desc") {
      return [...matched].sort(
        (a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0)
      );
    }
    if (filters.sortBy === "newest") {
      return [...matched].sort((a, b) =>
        String(b.createdAt || "").localeCompare(String(a.createdAt || ""))
      );
    }

    return matched;
  }, [products, filters, filterMeta]);

  const effectivePageSize =
    filteredList.length > 0
      ? Math.min(preferredPageSize, filteredList.length)
      : preferredPageSize;

  const totalPages = Math.max(
    1,
    Math.ceil(filteredList.length / effectivePageSize)
  );
  const safePage = Math.min(Math.max(1, currentPage), totalPages);

  useEffect(() => {
    if (currentPage !== safePage) {
      setCurrentPage(safePage);
    }
  }, [currentPage, safePage, setCurrentPage]);

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * effectivePageSize;
    return filteredList.slice(start, start + effectivePageSize);
  }, [filteredList, safePage, effectivePageSize]);

  const showCol = (key) => {
    if (key === "product") return true;
    return visibleColumns[key] !== false;
  };

  const totalColSpan = useMemo(() => {
    let count = 1;
    for (const col of columns) {
      if (col.key !== "product" && showCol(col.key)) {
        count += 1;
      }
    }
    count += 1;
    return count;
  }, [columns, visibleColumns]);

  const allPageSelected = useMemo(
    () =>
      paginatedProducts.length > 0 &&
      paginatedProducts.every((p) => selectedIds.includes(p.id)),
    [paginatedProducts, selectedIds]
  );

  const handleToggleAll = () => {
    if (allPageSelected) {
      const visibleSet = new Set(paginatedProducts.map((p) => p.id));
      setSelectedIds(selectedIds.filter((id) => !visibleSet.has(id)));
    } else {
      const merged = new Set([
        ...selectedIds,
        ...paginatedProducts.map((p) => p.id),
      ]);
      setSelectedIds(Array.from(merged));
    }
  };

  const handleReset = () => {
    resetAllCatalogState();
    const resetCols = {};
    for (const col of columns) {
      resetCols[col.key] = col.key !== "brand";
    }
    setVisibleColumns(resetCols);
  };

  const handleToggleColumn = (key) => {
    const meta = columns.find((c) => c.key === key);
    if (meta?.required) return;
    setVisibleColumns((prev) => ({
      ...prev,
      [key]: prev[key] === false ? true : false,
    }));
  };

  const handleDeleteClick = async (product) => {
    if (deletingId === product.id) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.title || product.name || "this product"}"?`
    );
    if (!confirmed) return;

    setDeletingId(product.id);

    try {
      if (typeof onDeleteProduct === "function") {
        await onDeleteProduct(product.id);
      } else {
        const result = await deleteProductById(product.id);
        if (!result.ok) {
          alert(result.message || "Failed to delete product.");
          return;
        }
        router.refresh();
      }
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete product.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-4">
      <FilterOption
        totalCount={products.length}
        filteredCount={filteredList.length}
        itemLabel="Products"
        filters={filters}
        onFiltersChange={setFilters}
        onReset={handleReset}
        statusOptions={statusOptions}
        categoryOptions={categoryOptions}
        subCategoryOptions={subCategoryOptions}
        brandOptions={brandOptions}
        minAvailablePrice={filterMeta?.minAvailablePrice ?? 0}
        maxAvailablePrice={filterMeta?.maxAvailablePrice ?? 0}
        minAvailableSales={filterMeta?.minAvailableSales ?? 0}
        maxAvailableSales={filterMeta?.maxAvailableSales ?? 0}
        minAvailableStock={filterMeta?.minAvailableStock ?? 0}
        maxAvailableStock={filterMeta?.maxAvailableStock ?? 0}
        minAvailableRating={filterMeta?.minAvailableRating ?? 0}
        maxAvailableRating={filterMeta?.maxAvailableRating ?? 5}
        minAvailableDate={filterMeta?.minAvailableDate ?? ""}
        maxAvailableDate={filterMeta?.maxAvailableDate ?? ""}
        columns={columns}
        visibleColumns={visibleColumns}
        onToggleColumn={handleToggleColumn}
      />

      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/85 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-4 py-3.5">Product</th>
                {showCol("category") && (
                  <th className="px-4 py-3.5">Category</th>
                )}
                {showCol("subCategory") && (
                  <th className="px-4 py-3.5">Sub Category</th>
                )}
                {showCol("brand") && <th className="px-4 py-3.5">Brand</th>}
                {showCol("price") && <th className="px-4 py-3.5">Price</th>}
                {showCol("sales") && <th className="px-4 py-3.5">Sales</th>}
                {showCol("stock") && <th className="px-4 py-3.5">Stock</th>}
                {showCol("rating") && <th className="px-4 py-3.5">Rating</th>}
                {showCol("status") && <th className="px-4 py-3.5">Status</th>}
                {showCol("createdAt") && (
                  <th className="px-4 py-3.5">Created Date</th>
                )}
                <th className="px-4 py-3.5 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm">
              {paginatedProducts.length === 0 ? (
                <tr>
                  <td
                    colSpan={totalColSpan}
                    className="px-6 py-12 text-center text-sm text-slate-500"
                  >
                    No matching products found.
                  </td>
                </tr>
              ) : (
                paginatedProducts.map((product) => {
                  const checked = selectedIds.includes(product.id);
                  const thumbUrl =
                    product.imageUrl || product.images?.[0] || null;
                  const stockNum = Number(product.stock) || 0;
                  const displayTitle = product.title || product.name || "—";
                  const displayDiscount =
                    product.discount ?? product.discountPercent ?? 0;
                  const displayOldPrice =
                    product.oldPrice ?? product.compareAtPrice ?? null;

                  return (
                    <tr
                      key={product.id}
                      className={`transition-colors hover:bg-slate-50/90 ${
                        checked ? "bg-emerald-50/35" : ""
                      }`}
                    >
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50">
                            {thumbUrl ? (
                              <img
                                src={thumbUrl}
                                alt={displayTitle}
                                loading="lazy"
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <LuPackage className="h-5 w-5 text-slate-400" />
                            )}
                          </div>
                          <div className="min-w-0 max-w-[240px]">
                            <p className="truncate font-semibold text-slate-900">
                              {displayTitle}
                            </p>
                            <p className="truncate text-xs text-slate-500">
                              {product.brand || "Generic"}
                              {product.sku ? ` • ${product.sku}` : ""}
                            </p>
                          </div>
                        </div>
                      </td>

                      {showCol("category") && (
                        <td className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-700">
                          {product.category || "—"}
                        </td>
                      )}

                      {showCol("subCategory") && (
                        <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">
                          {product.subCategory || "—"}
                        </td>
                      )}

                      {showCol("brand") && (
                        <td className="whitespace-nowrap px-4 py-3.5 text-slate-700">
                          {product.brand || "—"}
                        </td>
                      )}

                      {showCol("price") && (
                        <td className="whitespace-nowrap px-4 py-3.5 tabular-nums">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-indigo-600">
                              {formatMoney(product.price, currency)}
                            </span>
                            {displayDiscount > 0 && (
                              <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                                -{displayDiscount}%
                              </span>
                            )}
                          </div>
                          {displayOldPrice && (
                            <div className="text-xs text-slate-400 line-through">
                              {formatMoney(displayOldPrice, currency)}
                            </div>
                          )}
                        </td>
                      )}

                      {showCol("sales") && (
                        <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-slate-800 tabular-nums">
                          {(Number(product.salesCount) || 0).toLocaleString(
                            "en-US"
                          )}{" "}
                          sale
                        </td>
                      )}

                      {showCol("stock") && (
                        <td className="whitespace-nowrap px-4 py-3.5 tabular-nums">
                          <span
                            className={`font-semibold ${
                              stockNum === 0
                                ? "text-rose-600"
                                : stockNum <= 10
                                ? "text-amber-600"
                                : "text-blue-600"
                            }`}
                          >
                            {stockNum.toLocaleString("en-US")}
                          </span>
                        </td>
                      )}

                      {showCol("rating") && (
                        <td className="whitespace-nowrap px-4 py-3.5">
                          <StarRating rating={product.rating} />
                        </td>
                      )}

                      {showCol("status") && (
                        <td className="whitespace-nowrap px-4 py-3.5">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusBadgeStyle(
                              product.status
                            )}`}
                          >
                            {product.status}
                          </span>
                        </td>
                      )}

                      {showCol("createdAt") && (
                        <td className="whitespace-nowrap px-4 py-3.5 text-xs text-slate-600 tabular-nums">
                          {formatDateDisplay(product.createdAt)}
                        </td>
                      )}

                      <td className="whitespace-nowrap px-4 py-3.5 text-right">
                        <div className="inline-flex items-center justify-end gap-1">
                          <Link
                            href={`/products/${product.id}/edit`}
                            aria-label={`Edit ${displayTitle}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-indigo-600"
                          >
                            <LuPencil className="h-4 w-4" />
                          </Link>

                          <Link
                            href={`/products/${product.id}`}
                            aria-label={`View ${displayTitle}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-emerald-600"
                          >
                            <LuEye className="h-4 w-4" />
                          </Link>

                          <button
                            type="button"
                            onClick={() => handleDeleteClick(product)}
                            disabled={deletingId === product.id}
                            aria-label={`Delete ${displayTitle}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <LuTrash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Pagination
        totalItems={filteredList.length}
        page={safePage}
        pageSize={effectivePageSize}
        defaultPageSize={defaultPageSize}
        idPrefix="products-pagination"
        onPageChange={setCurrentPage}
        onPageSizeChange={(nextSize) => {
          setPreferredPageSize(nextSize);
          setCurrentPage(1);
        }}
        onResetRowsPerPage={handleResetRowsPerPage}
      />
    </div>
  );
}