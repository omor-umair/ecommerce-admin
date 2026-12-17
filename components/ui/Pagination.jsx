// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import {
//   LuChevronsLeft,
//   LuChevronLeft,
//   LuChevronRight,
//   LuChevronsRight,
//   LuCheck,
//   LuRotateCcw,
// } from "react-icons/lu";
// import { useProductCatalogStore } from "@/store/zustand/useProductCatalogStore";


// const DEFAULT_PAGE_SIZES = [5, 10, 20, 30, 50];
// const MIN_SIZE = 1;
// const MAX_SIZE = 500;

// function parsePositiveInt(value) {
//   if (value === "" || value === null || value === undefined) return null;
//   const trimmed = String(value).trim();
//   if (!/^\d+$/.test(trimmed)) return null;
//   const num = Number(trimmed);
//   if (!Number.isSafeInteger(num) || num < 1) return null;
//   return num;
// }

// export default function Pagination({
//   totalItems = 0,
//   pageSizeOptions = DEFAULT_PAGE_SIZES,
//   className = "",
// }) {
//   const safeTotal = Math.max(0, Number(totalItems) || 0);
//   const maxAllowedSize = safeTotal > 0 ? Math.min(MAX_SIZE, safeTotal) : 0;

//   const currentPageStore = useProductCatalogStore((s) => s.currentPage);
//   const defaultPageSize = useProductCatalogStore((s) => s.defaultPageSize);
//   const preferredPageSize = useProductCatalogStore((s) => s.preferredPageSize);
//   const setCurrentPage = useProductCatalogStore((s) => s.setCurrentPage);
//   const setPreferredPageSize = useProductCatalogStore(
//     (s) => s.setPreferredPageSize
//   );
//   const resetRowsPerPage = useProductCatalogStore((s) => s.resetRowsPerPage);

//   const effectiveSize =
//     maxAllowedSize > 0
//       ? Math.min(preferredPageSize, maxAllowedSize)
//       : preferredPageSize;

//   const totalPages =
//     safeTotal === 0 ? 1 : Math.max(1, Math.ceil(safeTotal / effectiveSize));
//   const currentPage = Math.min(Math.max(1, currentPageStore), totalPages);

//   const [isCustomSizeOpen, setIsCustomSizeOpen] = useState(false);
//   const [customSizeText, setCustomSizeText] = useState("");
//   const [isEditingPage, setIsEditingPage] = useState(false);
//   const [pageInputText, setPageInputText] = useState(String(currentPage));

//   const customSizeWrapRef = useRef(null);
//   const pageJumpWrapRef = useRef(null);

//   useEffect(() => {
//     if (!isEditingPage) {
//       setPageInputText(String(currentPage));
//     }
//   }, [currentPage, isEditingPage]);

//   useEffect(() => {
//     if (!isCustomSizeOpen) return;
//     const handleOutside = (event) => {
//       if (
//         customSizeWrapRef.current &&
//         !customSizeWrapRef.current.contains(event.target)
//       ) {
//         setIsCustomSizeOpen(false);
//         setCustomSizeText("");
//       }
//     };
//     document.addEventListener("mousedown", handleOutside);
//     return () => document.removeEventListener("mousedown", handleOutside);
//   }, [isCustomSizeOpen]);

//   useEffect(() => {
//     if (!isEditingPage) return;
//     const handleOutside = (event) => {
//       if (
//         pageJumpWrapRef.current &&
//         !pageJumpWrapRef.current.contains(event.target)
//       ) {
//         setPageInputText(String(currentPage));
//         setIsEditingPage(false);
//       }
//     };
//     document.addEventListener("mousedown", handleOutside);
//     return () => document.removeEventListener("mousedown", handleOutside);
//   }, [isEditingPage, currentPage]);

//   const handleSizeSelect = (e) => {
//     const val = e.target.value;
//     if (val === "__custom__") {
//       if (maxAllowedSize <= 0) return;
//       setIsCustomSizeOpen(true);
//       setCustomSizeText(String(effectiveSize));
//       return;
//     }
//     setIsCustomSizeOpen(false);
//     const parsed = parsePositiveInt(val);
//     if (parsed !== null && maxAllowedSize > 0) {
//       setPreferredPageSize(Math.min(parsed, maxAllowedSize));
//     }
//   };

//   const handleCustomInputChange = (e) => {
//     const digitsOnly = e.target.value.replace(/[^\d]/g, "");
//     if (digitsOnly === "") {
//       setCustomSizeText("");
//       return;
//     }
//     const num = Number(digitsOnly);
//     if (!Number.isSafeInteger(num)) return;
//     if (maxAllowedSize > 0 && num > maxAllowedSize) {
//       setCustomSizeText(String(maxAllowedSize));
//       return;
//     }
//     setCustomSizeText(digitsOnly.slice(0, 3));
//   };

//   const parsedCustom = parsePositiveInt(customSizeText);
//   const isCustomValidAndDifferent =
//     maxAllowedSize > 0 &&
//     parsedCustom !== null &&
//     parsedCustom >= MIN_SIZE &&
//     parsedCustom <= maxAllowedSize &&
//     parsedCustom !== effectiveSize;

//   const handleCustomSave = (e) => {
//     e.preventDefault();
//     if (isCustomValidAndDifferent) {
//       setPreferredPageSize(parsedCustom);
//       setIsCustomSizeOpen(false);
//       setCustomSizeText("");
//     }
//   };

//   const goToPage = (targetPage) => {
//     const valid = parsePositiveInt(targetPage);
//     if (valid === null) return;
//     const clamped = Math.min(Math.max(1, valid), totalPages);
//     setCurrentPage(clamped);
//     setPageInputText(String(clamped));
//     setIsEditingPage(false);
//   };

//   const handlePageInputChange = (e) => {
//     const digitsOnly = e.target.value.replace(/[^\d]/g, "");
//     if (digitsOnly === "") {
//       setPageInputText("");
//       return;
//     }
//     const num = Number(digitsOnly);
//     if (!Number.isSafeInteger(num)) return;
//     if (num > totalPages) {
//       setPageInputText(String(totalPages));
//       return;
//     }
//     setPageInputText(digitsOnly.slice(0, 6));
//   };

//   const parsedJump = parsePositiveInt(pageInputText);
//   const isJumpValid =
//     parsedJump !== null && parsedJump >= 1 && parsedJump <= totalPages;

//   const handleJumpSubmit = (e) => {
//     e.preventDefault();
//     if (isJumpValid) {
//       goToPage(parsedJump);
//     }
//   };

//   const effectiveBaseline =
//     maxAllowedSize > 0 ? Math.min(defaultPageSize, maxAllowedSize) : defaultPageSize;
//   const canResetRowsPerPage =
//     maxAllowedSize > 0 && effectiveSize !== effectiveBaseline;

//   const startIdx =
//     safeTotal === 0 ? 0 : (currentPage - 1) * effectiveSize + 1;
//   const endIdx = Math.min(safeTotal, currentPage * effectiveSize);

//   const optionsList =
//     maxAllowedSize > 0
//       ? Array.from(
//           new Set(
//             [
//               ...(Array.isArray(pageSizeOptions)
//                 ? pageSizeOptions
//                 : DEFAULT_PAGE_SIZES),
//               effectiveSize,
//             ]
//               .map((n) => parsePositiveInt(n))
//               .filter((n) => n !== null && n >= MIN_SIZE && n <= maxAllowedSize)
//               .sort((a, b) => a - b)
//           )
//         )
//       : [];

//   const atStart = currentPage <= 1 || safeTotal === 0;
//   const atEnd = currentPage >= totalPages || safeTotal === 0;

//   return (
//     <div
//       className={`flex flex-col items-center justify-center gap-3 rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-center shadow-2xs lg:flex-row lg:justify-between lg:text-left ${className}`}
//       role="navigation"
//       aria-label="Pagination"
//     >
//       <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs text-slate-600 lg:justify-start">
//         <div
//           ref={customSizeWrapRef}
//           className="flex flex-wrap items-center justify-center gap-1.5"
//         >
//           <label
//             htmlFor="rows-per-page-select"
//             className="font-medium text-slate-600 whitespace-nowrap"
//           >
//             Rows per page
//           </label>

//           {!isCustomSizeOpen ? (
//             <select
//               id="rows-per-page-select"
//               disabled={maxAllowedSize <= 0}
//               value={String(effectiveSize)}
//               onChange={handleSizeSelect}
//               className="h-8 rounded-lg border border-slate-300 bg-slate-50/70 px-2 text-xs font-semibold text-slate-800 disabled:cursor-not-allowed disabled:opacity-50 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
//             >
//               {optionsList.map((sz) => (
//                 <option key={sz} value={String(sz)}>
//                   {sz}
//                 </option>
//               ))}
//               {maxAllowedSize > 0 && (
//                 <option value="__custom__">Custom...</option>
//               )}
//             </select>
//           ) : (
//             <form
//               onSubmit={handleCustomSave}
//               className="inline-flex items-center gap-1"
//             >
//               <input
//                 id="rows-per-page-select"
//                 type="text"
//                 inputMode="numeric"
//                 pattern="[0-9]*"
//                 autoFocus
//                 value={customSizeText}
//                 onChange={handleCustomInputChange}
//                 onKeyDown={(e) => {
//                   if (e.key === "Escape") {
//                     setIsCustomSizeOpen(false);
//                     setCustomSizeText("");
//                   }
//                 }}
//                 aria-label="Custom rows per page"
//                 className="h-8 w-16 rounded-lg border border-slate-300 bg-white px-1.5 text-center text-xs font-semibold text-slate-900 tabular-nums focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
//               />

//               {isCustomValidAndDifferent && (
//                 <button
//                   type="submit"
//                   aria-label="Save custom rows per page"
//                   className="inline-flex h-8 items-center gap-1 rounded-lg bg-emerald-600 px-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
//                 >
//                   <LuCheck className="h-3.5 w-3.5" />
//                   <span>Save</span>
//                 </button>
//               )}
//             </form>
//           )}

//           {canResetRowsPerPage && (
//             <button
//               type="button"
//               onClick={() => {
//                 setIsCustomSizeOpen(false);
//                 setCustomSizeText("");
//                 resetRowsPerPage();
//               }}
//               title="Reset rows per page"
//               aria-label="Reset rows per page"
//               className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
//             >
//               <LuRotateCcw className="h-3.5 w-3.5" />
//               <span>Reset</span>
//             </button>
//           )}
//         </div>

//         <span className="hidden sm:inline text-slate-300">|</span>

//         <span className="tabular-nums text-slate-500">
//           Showing{" "}
//           <strong className="font-semibold text-slate-800">{startIdx}</strong>–
//           <strong className="font-semibold text-slate-800">{endIdx}</strong> of{" "}
//           <strong className="font-semibold text-slate-800">{safeTotal}</strong>
//         </span>
//       </div>

//       <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-end">
//         <span className="text-xs font-medium text-slate-600 tabular-nums whitespace-nowrap">
//           Page{" "}
//           <strong className="font-bold text-slate-900">{currentPage}</strong> of{" "}
//           <strong className="font-bold text-slate-900">{totalPages}</strong>
//         </span>

//         <div className="inline-flex items-center justify-center gap-1">
//           <button
//             type="button"
//             onClick={() => goToPage(1)}
//             disabled={atStart}
//             aria-label="First page"
//             className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-600 bg-white text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
//           >
//             <LuChevronsLeft className="h-4 w-4" />
//           </button>

//           <button
//             type="button"
//             onClick={() => goToPage(currentPage - 1)}
//             disabled={atStart}
//             aria-label="Previous page"
//             className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-600 bg-white text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
//           >
//             <LuChevronLeft className="h-4 w-4" />
//           </button>

//           {!isEditingPage ? (
//             <button
//               type="button"
//               disabled={safeTotal === 0}
//               onClick={() => {
//                 setPageInputText(String(currentPage));
//                 setIsEditingPage(true);
//               }}
//               title="Click to jump to page"
//               aria-label={`Current page ${currentPage}. Click to enter page number`}
//               className="inline-flex h-8 min-w-8 items-center justify-center rounded-lg bg-emerald-600 px-2 text-xs font-bold text-white tabular-nums transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
//             >
//               {currentPage}
//             </button>
//           ) : (
//             <form
//               ref={pageJumpWrapRef}
//               onSubmit={handleJumpSubmit}
//               className="inline-flex items-center gap-1"
//             >
//               <input
//                 type="text"
//                 inputMode="numeric"
//                 pattern="[0-9]*"
//                 autoFocus
//                 value={pageInputText}
//                 onChange={handlePageInputChange}
//                 onKeyDown={(e) => {
//                   if (e.key === "Escape") {
//                     setPageInputText(String(currentPage));
//                     setIsEditingPage(false);
//                   }
//                 }}
//                 aria-label="Enter page number"
//                 className="h-8 w-14 rounded-lg border border-emerald-600 bg-white px-1 text-center text-xs font-bold text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
//               />

//               {isJumpValid && (
//                 <button
//                   type="submit"
//                   aria-label="Go to page"
//                   className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white transition hover:bg-emerald-700"
//                 >
//                   <LuCheck className="h-3.5 w-3.5" />
//                 </button>
//               )}
//             </form>
//           )}

//           <button
//             type="button"
//             onClick={() => goToPage(currentPage + 1)}
//             disabled={atEnd}
//             aria-label="Next page"
//             className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-600 bg-white text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
//           >
//             <LuChevronRight className="h-4 w-4" />
//           </button>

//           <button
//             type="button"
//             onClick={() => goToPage(totalPages)}
//             disabled={atEnd}
//             aria-label="Last page"
//             className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-600 bg-white text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
//           >
//             <LuChevronsRight className="h-4 w-4" />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

























































"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  LuChevronsLeft,
  LuChevronLeft,
  LuChevronRight,
  LuChevronsRight,
  LuCheck,
  LuRotateCcw,
} from "react-icons/lu";

const DEFAULT_PAGE_SIZES = [5, 10, 20, 30, 50];
const MIN_SIZE = 1;
const MAX_SIZE = 500;

function parsePositiveInt(value) {
  if (value === "" || value === null || value === undefined) return null;
  const trimmed = String(value).trim();
  if (!/^\d+$/.test(trimmed)) return null;
  const num = Number(trimmed);
  if (!Number.isSafeInteger(num) || num < 1) return null;
  return num;
}

export default function Pagination({
  totalItems = 0,
  page = 1,
  pageSize = 10,
  defaultPageSize = null,
  onPageChange,
  onPageSizeChange,
  onResetRowsPerPage,
  pageSizeOptions = DEFAULT_PAGE_SIZES,
  idPrefix = "pagination",
  className = "",
}) {
  const safeTotal = Math.max(0, Number(totalItems) || 0);
  const maxAllowedSize = safeTotal > 0 ? Math.min(MAX_SIZE, safeTotal) : 0;

  const parsedPageSize = parsePositiveInt(pageSize) ?? 10;
  const parsedDefaultSize =
    parsePositiveInt(defaultPageSize) ?? parsedPageSize;

  const effectiveSize =
    maxAllowedSize > 0
      ? Math.min(parsedPageSize, maxAllowedSize)
      : parsedPageSize;

  const totalPages =
    safeTotal === 0 ? 1 : Math.max(1, Math.ceil(safeTotal / effectiveSize));
  const currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages);

  const [isCustomSizeOpen, setIsCustomSizeOpen] = useState(false);
  const [customSizeText, setCustomSizeText] = useState("");
  const [isEditingPage, setIsEditingPage] = useState(false);
  const [pageInputText, setPageInputText] = useState(String(currentPage));

  const customSizeWrapRef = useRef(null);
  const pageJumpWrapRef = useRef(null);

  useEffect(() => {
    if (!isEditingPage) {
      setPageInputText(String(currentPage));
    }
  }, [currentPage, isEditingPage]);

  useEffect(() => {
    if (!isCustomSizeOpen) return;
    const handleOutside = (event) => {
      if (
        customSizeWrapRef.current &&
        !customSizeWrapRef.current.contains(event.target)
      ) {
        setIsCustomSizeOpen(false);
        setCustomSizeText("");
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [isCustomSizeOpen]);

  useEffect(() => {
    if (!isEditingPage) return;
    const handleOutside = (event) => {
      if (
        pageJumpWrapRef.current &&
        !pageJumpWrapRef.current.contains(event.target)
      ) {
        setPageInputText(String(currentPage));
        setIsEditingPage(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [isEditingPage, currentPage]);

  const applySize = (nextSize) => {
    if (maxAllowedSize <= 0) return;
    const valid = parsePositiveInt(nextSize);
    if (valid === null) return;
    const clamped = Math.min(Math.max(MIN_SIZE, valid), maxAllowedSize);
    onPageSizeChange?.(clamped);
    onPageChange?.(1);
  };

  const handleSizeSelect = (e) => {
    const val = e.target.value;
    if (val === "__custom__") {
      if (maxAllowedSize <= 0) return;
      setIsCustomSizeOpen(true);
      setCustomSizeText(String(effectiveSize));
      return;
    }
    setIsCustomSizeOpen(false);
    applySize(Number(val));
  };

  const handleCustomInputChange = (e) => {
    const digitsOnly = e.target.value.replace(/[^\d]/g, "");
    if (digitsOnly === "") {
      setCustomSizeText("");
      return;
    }
    const num = Number(digitsOnly);
    if (!Number.isSafeInteger(num)) return;
    if (maxAllowedSize > 0 && num > maxAllowedSize) {
      setCustomSizeText(String(maxAllowedSize));
      return;
    }
    setCustomSizeText(digitsOnly.slice(0, 3));
  };

  const parsedCustom = parsePositiveInt(customSizeText);
  const isCustomValidAndDifferent =
    maxAllowedSize > 0 &&
    parsedCustom !== null &&
    parsedCustom >= MIN_SIZE &&
    parsedCustom <= maxAllowedSize &&
    parsedCustom !== effectiveSize;

  const handleCustomSave = (e) => {
    e.preventDefault();
    if (isCustomValidAndDifferent) {
      applySize(parsedCustom);
      setIsCustomSizeOpen(false);
      setCustomSizeText("");
    }
  };

  const goToPage = (targetPage) => {
    const valid = parsePositiveInt(targetPage);
    if (valid === null) return;
    const clamped = Math.min(Math.max(1, valid), totalPages);
    onPageChange?.(clamped);
    setPageInputText(String(clamped));
    setIsEditingPage(false);
  };

  const handlePageInputChange = (e) => {
    const digitsOnly = e.target.value.replace(/[^\d]/g, "");
    if (digitsOnly === "") {
      setPageInputText("");
      return;
    }
    const num = Number(digitsOnly);
    if (!Number.isSafeInteger(num)) return;
    if (num > totalPages) {
      setPageInputText(String(totalPages));
      return;
    }
    setPageInputText(digitsOnly.slice(0, 6));
  };

  const parsedJump = parsePositiveInt(pageInputText);
  const isJumpValid =
    parsedJump !== null && parsedJump >= 1 && parsedJump <= totalPages;

  const handleJumpSubmit = (e) => {
    e.preventDefault();
    if (isJumpValid) {
      goToPage(parsedJump);
    }
  };

  const effectiveBaseline =
    maxAllowedSize > 0
      ? Math.min(parsedDefaultSize, maxAllowedSize)
      : parsedDefaultSize;
  const canResetRowsPerPage =
    maxAllowedSize > 0 && effectiveSize !== effectiveBaseline;

  const handleResetRows = () => {
    setIsCustomSizeOpen(false);
    setCustomSizeText("");
    if (typeof onResetRowsPerPage === "function") {
      onResetRowsPerPage();
    } else {
      onPageSizeChange?.(parsedDefaultSize);
      onPageChange?.(1);
    }
  };

  const startIdx =
    safeTotal === 0 ? 0 : (currentPage - 1) * effectiveSize + 1;
  const endIdx = Math.min(safeTotal, currentPage * effectiveSize);

  const optionsList =
    maxAllowedSize > 0
      ? Array.from(
          new Set(
            [
              ...(Array.isArray(pageSizeOptions)
                ? pageSizeOptions
                : DEFAULT_PAGE_SIZES),
              effectiveSize,
            ]
              .map((n) => parsePositiveInt(n))
              .filter((n) => n !== null && n >= MIN_SIZE && n <= maxAllowedSize)
              .sort((a, b) => a - b)
          )
        )
      : [];

  const atStart = currentPage <= 1 || safeTotal === 0;
  const atEnd = currentPage >= totalPages || safeTotal === 0;
  const selectId = `${idPrefix}-rows-per-page`;

  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-center shadow-2xs lg:flex-row lg:justify-between lg:text-left ${className}`}
      role="navigation"
      aria-label="Pagination"
    >
      <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs text-slate-600 lg:justify-start">
        <div
          ref={customSizeWrapRef}
          className="flex flex-wrap items-center justify-center gap-1.5"
        >
          <label
            htmlFor={selectId}
            className="font-medium text-slate-600 whitespace-nowrap"
          >
            Rows per page
          </label>

          {!isCustomSizeOpen ? (
            <select
              id={selectId}
              disabled={maxAllowedSize <= 0}
              value={String(effectiveSize)}
              onChange={handleSizeSelect}
              className="h-8 rounded-lg border border-slate-300 bg-slate-50/70 px-2 text-xs font-semibold text-slate-800 disabled:cursor-not-allowed disabled:opacity-50 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            >
              {optionsList.map((sz) => (
                <option key={sz} value={String(sz)}>
                  {sz}
                </option>
              ))}
              {maxAllowedSize > 0 && (
                <option value="__custom__">Custom...</option>
              )}
            </select>
          ) : (
            <form
              onSubmit={handleCustomSave}
              className="inline-flex items-center gap-1"
            >
              <input
                id={selectId}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                autoFocus
                value={customSizeText}
                onChange={handleCustomInputChange}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setIsCustomSizeOpen(false);
                    setCustomSizeText("");
                  }
                }}
                aria-label="Custom rows per page"
                className="h-8 w-16 rounded-lg border border-slate-300 bg-white px-1.5 text-center text-xs font-semibold text-slate-900 tabular-nums focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />

              {isCustomValidAndDifferent && (
                <button
                  type="submit"
                  aria-label="Save custom rows per page"
                  className="inline-flex h-8 items-center gap-1 rounded-lg bg-emerald-600 px-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
                >
                  <LuCheck className="h-3.5 w-3.5" />
                  <span>Save</span>
                </button>
              )}
            </form>
          )}

          {canResetRowsPerPage && (
            <button
              type="button"
              onClick={handleResetRows}
              title="Reset rows per page"
              aria-label="Reset rows per page"
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <LuRotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>

        <span className="hidden sm:inline text-slate-300">|</span>

        <span className="tabular-nums text-slate-500">
          Showing{" "}
          <strong className="font-semibold text-slate-800">{startIdx}</strong>–
          <strong className="font-semibold text-slate-800">{endIdx}</strong> of{" "}
          <strong className="font-semibold text-slate-800">{safeTotal}</strong>
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-end">
        <span className="text-xs font-medium text-slate-600 tabular-nums whitespace-nowrap">
          Page{" "}
          <strong className="font-bold text-slate-900">{currentPage}</strong> of{" "}
          <strong className="font-bold text-slate-900">{totalPages}</strong>
        </span>

        <div className="inline-flex items-center justify-center gap-1">
          <button
            type="button"
            onClick={() => goToPage(1)}
            disabled={atStart}
            aria-label="First page"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-600 bg-white text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <LuChevronsLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => goToPage(currentPage - 1)}
            disabled={atStart}
            aria-label="Previous page"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-600 bg-white text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <LuChevronLeft className="h-4 w-4" />
          </button>

          {!isEditingPage ? (
            <button
              type="button"
              disabled={safeTotal === 0}
              onClick={() => {
                setPageInputText(String(currentPage));
                setIsEditingPage(true);
              }}
              title="Click to jump to page"
              aria-label={`Current page ${currentPage}. Click to enter page number`}
              className="inline-flex h-8 min-w-8 items-center justify-center rounded-lg bg-emerald-600 px-2 text-xs font-bold text-white tabular-nums transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
            >
              {currentPage}
            </button>
          ) : (
            <form
              ref={pageJumpWrapRef}
              onSubmit={handleJumpSubmit}
              className="inline-flex items-center gap-1"
            >
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                autoFocus
                value={pageInputText}
                onChange={handlePageInputChange}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setPageInputText(String(currentPage));
                    setIsEditingPage(false);
                  }
                }}
                aria-label="Enter page number"
                className="h-8 w-14 rounded-lg border border-emerald-600 bg-white px-1 text-center text-xs font-bold text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />

              {isJumpValid && (
                <button
                  type="submit"
                  aria-label="Go to page"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white transition hover:bg-emerald-700"
                >
                  <LuCheck className="h-3.5 w-3.5" />
                </button>
              )}
            </form>
          )}

          <button
            type="button"
            onClick={() => goToPage(currentPage + 1)}
            disabled={atEnd}
            aria-label="Next page"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-600 bg-white text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <LuChevronRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => goToPage(totalPages)}
            disabled={atEnd}
            aria-label="Last page"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-600 bg-white text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <LuChevronsRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}