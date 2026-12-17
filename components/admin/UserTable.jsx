// "use client";

// import React, { useEffect, useMemo, useState } from "react";
// import {
//   LuMail,
//   LuPhone,
//   LuCalendar,
//   LuTrash2,
// } from "react-icons/lu";
// import { FaArrowRotateLeft } from "react-icons/fa6";
// import UserFilterOption from "@/components/ui/UserFilterOption";
// import { useUserCatalogStore } from "@/store/zustand/useUserCatalogStore";
// import Pagination from "../ui/Pagination";

// const AVATAR_COLORS = [
//   "bg-emerald-600 text-white",
//   "bg-indigo-600 text-white",
//   "bg-amber-600 text-white",
//   "bg-sky-600 text-white",
//   "bg-rose-600 text-white",
// ];

// function getInitials(name = "") {
//   const parts = String(name).trim().split(/\s+/).filter(Boolean);
//   if (parts.length === 0) return "U";
//   if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
//   return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
// }

// function getStatusBadge(status) {
//   if (status === "Suspended") {
//     return "bg-rose-50 text-rose-700 ring-1 ring-rose-600/20";
//   }
//   if (status === "Inactive") {
//     return "bg-amber-50 text-amber-700 ring-1 ring-amber-600/20";
//   }
//   return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20";
// }

// function formatDateText(isoDate) {
//   if (!isoDate) return "—";
//   const d = new Date(isoDate);
//   if (Number.isNaN(d.getTime())) return "—";
//   return d.toISOString().slice(0, 10);
// }

// export default function UserTable({
//   users = [],
//   filterMeta = {},
//   defaultPageSize = 5,
//   onDeleteUser,
//   onDeleteSelectedUsers,
// }) {
//   const [items, setItems] = useState(users);

//   useEffect(() => {
//     setItems(users);
//   }, [users]);

//   const filters = useUserCatalogStore((s) => s.filters);
//   const currentPage = useUserCatalogStore((s) => s.currentPage);
//   const preferredPageSize = useUserCatalogStore((s) => s.preferredPageSize);
//   const selectedIds = useUserCatalogStore((s) => s.selectedIds);
//   const initUserDefaults = useUserCatalogStore((s) => s.initUserDefaults);
//   const setFilters = useUserCatalogStore((s) => s.setFilters);
//   const setCurrentPage = useUserCatalogStore((s) => s.setCurrentPage);
//   const resetAllUserState = useUserCatalogStore((s) => s.resetAllUserState);
//   const toggleSelectUser = useUserCatalogStore((s) => s.toggleSelectUser);
//   const setSelectedIds = useUserCatalogStore((s) => s.setSelectedIds);

//   useEffect(() => {
//     initUserDefaults(defaultPageSize);
//   }, [defaultPageSize, initUserDefaults]);

//   const columns = useMemo(() => {
//     if (
//       Array.isArray(filterMeta?.availableColumns) &&
//       filterMeta.availableColumns.length > 0
//     ) {
//       return filterMeta.availableColumns;
//     }
//     return [
//       { key: "user", label: "User", required: true },
//       { key: "role", label: "Role", required: false },
//       { key: "phone", label: "Phone No", required: false },
//       { key: "orders", label: "Orders", required: false },
//       { key: "status", label: "Status", required: false },
//       { key: "createdAt", label: "Created Date", required: false },
//     ];
//   }, [filterMeta]);

//   const [visibleColumns, setVisibleColumns] = useState(() => {
//     const map = {};
//     for (const col of columns) {
//       map[col.key] = true;
//     }
//     return map;
//   });

//   useEffect(() => {
//     setVisibleColumns((prev) => {
//       const next = { ...prev };
//       for (const col of columns) {
//         if (next[col.key] === undefined) {
//           next[col.key] = true;
//         }
//       }
//       return next;
//     });
//   }, [columns]);

//   const roleOptions = useMemo(() => {
//     if (Array.isArray(filterMeta?.roles)) return filterMeta.roles;
//     return Array.from(new Set(items.map((u) => u.role).filter(Boolean)));
//   }, [filterMeta, items]);

//   const statusOptions = useMemo(() => {
//     if (Array.isArray(filterMeta?.statuses)) return filterMeta.statuses;
//     return Array.from(new Set(items.map((u) => u.status).filter(Boolean)));
//   }, [filterMeta, items]);

//   const filteredUsers = useMemo(() => {
//     const q = (filters.search || "").trim().toLowerCase();

//     const minBoundOrd = Number(filterMeta?.minAvailableOrders) || 0;
//     const maxBoundOrd = Number(filterMeta?.maxAvailableOrders) || 0;
//     const minOrd =
//       filters.minOrders !== "" && !Number.isNaN(Number(filters.minOrders))
//         ? Number(filters.minOrders)
//         : null;
//     const maxOrd =
//       filters.maxOrders !== "" && !Number.isNaN(Number(filters.maxOrders))
//         ? Number(filters.maxOrders)
//         : null;

//     const invalidOrders =
//       (minOrd !== null && (minOrd < minBoundOrd || minOrd > maxBoundOrd)) ||
//       (maxOrd !== null && (maxOrd < minBoundOrd || maxOrd > maxBoundOrd)) ||
//       (minOrd !== null && maxOrd !== null && minOrd > maxOrd);

//     const invalidDate =
//       (Boolean(filters.fromDate) &&
//         Boolean(filterMeta?.minAvailableDate) &&
//         filters.fromDate < filterMeta.minAvailableDate) ||
//       (Boolean(filters.toDate) &&
//         Boolean(filterMeta?.maxAvailableDate) &&
//         filters.toDate > filterMeta.maxAvailableDate) ||
//       (Boolean(filters.fromDate) &&
//         Boolean(filters.toDate) &&
//         filters.fromDate > filters.toDate);

//     const matched = items.filter((u) => {
//       if (filters.role !== "all" && u.role !== filters.role) return false;
//       if (filters.status !== "all" && u.status !== filters.status) return false;

//       if (!invalidOrders) {
//         const ord = Number(u.ordersCount) || 0;
//         if (minOrd !== null && ord < minOrd) return false;
//         if (maxOrd !== null && ord > maxOrd) return false;
//       }

//       if (!invalidDate) {
//         const d = u.createdDate || "";
//         if (filters.fromDate && d && d < filters.fromDate) return false;
//         if (filters.toDate && d && d > filters.toDate) return false;
//       }

//       if (q) {
//         const haystack = `${u.name} ${u.email} ${u.phone} ${u.role}`.toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       return true;
//     });

//     if (filters.sortBy === "newest") {
//       return [...matched].sort((a, b) =>
//         String(b.createdAt || "").localeCompare(String(a.createdAt || ""))
//       );
//     }
//     if (filters.sortBy === "oldest") {
//       return [...matched].sort((a, b) =>
//         String(a.createdAt || "").localeCompare(String(b.createdAt || ""))
//       );
//     }
//     if (filters.sortBy === "name_asc") {
//       return [...matched].sort((a, b) => a.name.localeCompare(b.name));
//     }
//     if (filters.sortBy === "orders_desc") {
//       return [...matched].sort(
//         (a, b) => (Number(b.ordersCount) || 0) - (Number(a.ordersCount) || 0)
//       );
//     }

//     return matched;
//   }, [items, filters, filterMeta]);

//   const effectivePageSize =
//     filteredUsers.length > 0
//       ? Math.min(preferredPageSize, filteredUsers.length)
//       : preferredPageSize;

//   const totalPages = Math.max(
//     1,
//     Math.ceil(filteredUsers.length / effectivePageSize)
//   );
//   const safePage = Math.min(Math.max(1, currentPage), totalPages);

//   useEffect(() => {
//     if (currentPage !== safePage) {
//       setCurrentPage(safePage);
//     }
//   }, [currentPage, safePage, setCurrentPage]);

//   const paginatedUsers = useMemo(() => {
//     const start = (safePage - 1) * effectivePageSize;
//     return filteredUsers.slice(start, start + effectivePageSize);
//   }, [filteredUsers, safePage, effectivePageSize]);

//   const showCol = (key) => {
//     if (key === "user") return true;
//     return visibleColumns[key] !== false;
//   };

//   const totalColSpan = useMemo(() => {
//     let count = 2; // checkbox + user
//     for (const col of columns) {
//       if (col.key !== "user" && showCol(col.key)) count += 1;
//     }
//     count += 1; // action
//     return count;
//   }, [columns, visibleColumns]);

//   const allVisibleSelected = useMemo(
//     () =>
//       paginatedUsers.length > 0 &&
//       paginatedUsers.every((u) => selectedIds.includes(u.id)),
//     [paginatedUsers, selectedIds]
//   );

//   const handleToggleAllVisible = () => {
//     if (allVisibleSelected) {
//       const visSet = new Set(paginatedUsers.map((u) => u.id));
//       setSelectedIds(selectedIds.filter((id) => !visSet.has(id)));
//     } else {
//       const merged = new Set([
//         ...selectedIds,
//         ...paginatedUsers.map((u) => u.id),
//       ]);
//       setSelectedIds(Array.from(merged));
//     }
//   };

//   const handleSingleDelete = (userId) => {
//     setItems((prev) => prev.filter((u) => u.id !== userId));
//     setSelectedIds(selectedIds.filter((id) => id !== userId));
//     onDeleteUser?.(userId);
//   };

//   const handleBulkDelete = () => {
//     if (selectedIds.length === 0) return;
//     const idSet = new Set(selectedIds);
//     setItems((prev) => prev.filter((u) => !idSet.has(u.id)));
//     onDeleteSelectedUsers?.(selectedIds);
//     setSelectedIds([]);
//   };

//   const handleResetAll = () => {
//     resetAllUserState();
//     const resetCols = {};
//     for (const col of columns) resetCols[col.key] = true;
//     setVisibleColumns(resetCols);
//   };

//   const handleToggleColumn = (key) => {
//     const meta = columns.find((c) => c.key === key);
//     if (meta?.required) return;
//     setVisibleColumns((prev) => ({
//       ...prev,
//       [key]: prev[key] === false ? true : false,
//     }));
//   };

//   const handleResetColumns = () => {
//     const resetCols = {};
//     for (const col of columns) resetCols[col.key] = true;
//     setVisibleColumns(resetCols);
//   };

//   return (
//     <div className="space-y-3.5">
//       <UserFilterOption
//         totalCount={items.length}
//         filteredCount={filteredUsers.length}
//         selectedCount={selectedIds.length}
//         onBulkDelete={handleBulkDelete}
//         filters={filters}
//         onFiltersChange={setFilters}
//         onReset={handleResetAll}
//         roleOptions={roleOptions}
//         statusOptions={statusOptions}
//         minAvailableOrders={filterMeta?.minAvailableOrders ?? 0}
//         maxAvailableOrders={filterMeta?.maxAvailableOrders ?? 0}
//         minAvailableDate={filterMeta?.minAvailableDate ?? ""}
//         maxAvailableDate={filterMeta?.maxAvailableDate ?? ""}
//         columns={columns}
//         visibleColumns={visibleColumns}
//         onToggleColumn={handleToggleColumn}
//         onResetColumns={handleResetColumns}
//       />

//       {/* Desktop & Tablet Responsive Table */}
//       <div className="hidden md:block overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs">
//         <div className="overflow-x-auto">
//           <table className="w-full min-w-[760px] border-collapse text-left">
//             <thead>
//               <tr className="border-b border-slate-200 bg-slate-50/90 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
//                 <th className="w-11 px-4 py-3.5">
//                   <input
//                     type="checkbox"
//                     checked={allVisibleSelected}
//                     onChange={handleToggleAllVisible}
//                     aria-label="Select all visible users"
//                     className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600/30"
//                   />
//                 </th>
//                 <th className="px-4 py-3.5">User</th>
//                 {showCol("role") && <th className="px-4 py-3.5">Role</th>}
//                 {showCol("phone") && (
//                   <th className="px-4 py-3.5">User Phone No</th>
//                 )}
//                 {showCol("orders") && <th className="px-4 py-3.5">Orders</th>}
//                 {showCol("status") && <th className="px-4 py-3.5">Status</th>}
//                 {showCol("createdAt") && (
//                   <th className="px-4 py-3.5">Created</th>
//                 )}
//                 <th className="px-4 py-3.5 text-right">Action</th>
//               </tr>
//             </thead>

//             <tbody className="divide-y divide-slate-100 text-sm">
//               {paginatedUsers.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={totalColSpan}
//                     className="px-6 py-10 text-center text-sm text-slate-500"
//                   >
//                     No matching users found.
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedUsers.map((user, idx) => {
//                   const checked = selectedIds.includes(user.id);
//                   const badgeTone = AVATAR_COLORS[idx % AVATAR_COLORS.length];

//                   return (
//                     <tr
//                       key={user.id}
//                       className={`transition-colors hover:bg-slate-50/90 ${
//                         checked ? "bg-emerald-50/35" : ""
//                       }`}
//                     >
//                       <td className="px-4 py-3.5">
//                         <input
//                           type="checkbox"
//                           checked={checked}
//                           onChange={() => toggleSelectUser(user.id)}
//                           aria-label={`Select ${user.name}`}
//                           className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600/30"
//                         />
//                       </td>

//                       <td className="px-4 py-3.5">
//                         <div className="flex items-center gap-3">
//                           {user.avatarUrl ? (
//                             <img
//                               src={user.avatarUrl}
//                               alt={user.name}
//                               loading="lazy"
//                               className="h-10 w-10 shrink-0 rounded-xl border border-slate-200 object-cover"
//                             />
//                           ) : (
//                             <div
//                               className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${badgeTone}`}
//                             >
//                               {getInitials(user.name)}
//                             </div>
//                           )}
//                           <div className="min-w-0">
//                             <p className="truncate font-semibold text-slate-900">
//                               {user.name}
//                             </p>
//                             <p className="flex items-center gap-1 truncate text-xs text-slate-500">
//                               <LuMail className="h-3 w-3 shrink-0 text-slate-400" />
//                               <span className="truncate">
//                                 {user.email || "—"}
//                               </span>
//                             </p>
//                           </div>
//                         </div>
//                       </td>

//                       {showCol("role") && (
//                         <td className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold text-slate-700">
//                           {user.role}
//                         </td>
//                       )}

//                       {showCol("phone") && (
//                         <td className="whitespace-nowrap px-4 py-3.5 text-xs text-slate-700 tabular-nums">
//                           <span className="inline-flex items-center gap-1.5">
//                             <LuPhone className="h-3.5 w-3.5 text-slate-400" />
//                             <span>{user.phone || "—"}</span>
//                           </span>
//                         </td>
//                       )}

//                       {showCol("orders") && (
//                         <td className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold text-slate-800 tabular-nums">
//                           {user.ordersCount.toLocaleString("en-US")}
//                         </td>
//                       )}

//                       {showCol("status") && (
//                         <td className="whitespace-nowrap px-4 py-3.5">
//                           <span
//                             className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusBadge(
//                               user.status
//                             )}`}
//                           >
//                             {user.status}
//                           </span>
//                         </td>
//                       )}

//                       {showCol("createdAt") && (
//                         <td className="whitespace-nowrap px-4 py-3.5 text-xs text-slate-600 tabular-nums">
//                           <span className="inline-flex items-center gap-1.5">
//                             <LuCalendar className="h-3.5 w-3.5 text-slate-400" />
//                             <span>{formatDateText(user.createdAt)}</span>
//                           </span>
//                         </td>
//                       )}

//                       <td className="whitespace-nowrap px-4 py-3.5 text-right">
//                         <button
//                           type="button"
//                           onClick={() => handleSingleDelete(user.id)}
//                           className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50/60 px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wide text-rose-600 transition hover:bg-rose-600 hover:text-white"
//                         >
//                           <LuTrash2 className="h-3.5 w-3.5" />
//                           <span>Delete</span>
//                         </button>
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Mobile Responsive Card List */}
//       <div className="space-y-2.5 md:hidden">
//         {paginatedUsers.length === 0 ? (
//           <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
//             No matching users found.
//           </div>
//         ) : (
//           paginatedUsers.map((user, idx) => {
//             const checked = selectedIds.includes(user.id);
//             const badgeTone = AVATAR_COLORS[idx % AVATAR_COLORS.length];

//             return (
//               <div
//                 key={user.id}
//                 className={`rounded-2xl border bg-white p-3.5 shadow-2xs transition ${
//                   checked
//                     ? "border-emerald-300 bg-emerald-50/20"
//                     : "border-slate-200/90"
//                 }`}
//               >
//                 <div className="flex items-start justify-between gap-2.5">
//                   <div className="flex items-center gap-2.5 min-w-0">
//                     <input
//                       type="checkbox"
//                       checked={checked}
//                       onChange={() => toggleSelectUser(user.id)}
//                       aria-label={`Select ${user.name}`}
//                       className="h-4 w-4 shrink-0 rounded border-slate-300 text-emerald-600"
//                     />
//                     {user.avatarUrl ? (
//                       <img
//                         src={user.avatarUrl}
//                         alt={user.name}
//                         loading="lazy"
//                         className="h-10 w-10 shrink-0 rounded-xl border border-slate-200 object-cover"
//                       />
//                     ) : (
//                       <div
//                         className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${badgeTone}`}
//                       >
//                         {getInitials(user.name)}
//                       </div>
//                     )}
//                     <div className="min-w-0">
//                       <p className="truncate text-sm font-bold text-slate-900">
//                         {user.name}
//                       </p>
//                       <p className="truncate text-xs text-slate-500">
//                         {user.email || "—"}
//                       </p>
//                     </div>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={() => handleSingleDelete(user.id)}
//                     className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-bold uppercase text-rose-600 hover:bg-rose-600 hover:text-white"
//                   >
//                     <LuTrash2 className="h-3.5 w-3.5" />
//                     <span>Delete</span>
//                   </button>
//                 </div>

//                 <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs text-slate-600">
//                   <span>{user.phone || "—"}</span>
//                   <span className="tabular-nums">
//                     {formatDateText(user.createdAt)}
//                   </span>
//                   <span
//                     className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${getStatusBadge(
//                       user.status
//                     )}`}
//                   >
//                     {user.status}
//                   </span>
//                 </div>
//               </div>
//             );
//           })
//         )}
//       </div>

//       {/* Pagination Bar wired directly to useUserCatalogStore */}
//       {/* <UserPaginationBar totalItems={filteredUsers.length} /> */}
//       <Pagination totalItems={filteredUsers.length} />
//     </div>
//   );
// }

// function UserPaginationBar({ totalItems = 0 }) {
//   const currentPageStore = useUserCatalogStore((s) => s.currentPage);
//   const defaultPageSize = useUserCatalogStore((s) => s.defaultPageSize);
//   const preferredPageSize = useUserCatalogStore((s) => s.preferredPageSize);
//   const setCurrentPage = useUserCatalogStore((s) => s.setCurrentPage);
//   const setPreferredPageSize = useUserCatalogStore((s) => s.setPreferredPageSize);
//   const resetRowsPerPage = useUserCatalogStore((s) => s.resetRowsPerPage);

//   const safeTotal = Math.max(0, Number(totalItems) || 0);
//   const maxAllowedSize = safeTotal > 0 ? Math.min(500, safeTotal) : 0;
//   const effectiveSize =
//     maxAllowedSize > 0
//       ? Math.min(preferredPageSize, maxAllowedSize)
//       : preferredPageSize;

//   const totalPages =
//     safeTotal === 0 ? 1 : Math.max(1, Math.ceil(safeTotal / effectiveSize));
//   const currentPage = Math.min(Math.max(1, currentPageStore), totalPages);

//   const startIdx = safeTotal === 0 ? 0 : (currentPage - 1) * effectiveSize + 1;
//   const endIdx = Math.min(safeTotal, currentPage * effectiveSize);

//   const sizeOptions = useMemo(() => {
//     if (maxAllowedSize <= 0) return [];
//     const base = [5, 10, 20, 30, 50, effectiveSize].filter(
//       (n) => Number.isInteger(n) && n >= 1 && n <= maxAllowedSize
//     );
//     return Array.from(new Set(base)).sort((a, b) => a - b);
//   }, [maxAllowedSize, effectiveSize]);

//   const effectiveBaseline =
//     maxAllowedSize > 0 ? Math.min(defaultPageSize, maxAllowedSize) : defaultPageSize;
//   const canResetRows = maxAllowedSize > 0 && effectiveSize !== effectiveBaseline;

//   return (
//     <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-center shadow-2xs sm:flex-row sm:justify-between sm:text-left">
//       <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-600">
//         <label htmlFor="user-rows-per-page" className="font-medium">
//           Rows per page
//         </label>
//         <select
//           id="user-rows-per-page"
//           disabled={maxAllowedSize <= 0}
//           value={String(effectiveSize)}
//           onChange={(e) => {
//             const val = Number(e.target.value);
//             if (Number.isInteger(val) && val >= 1 && maxAllowedSize > 0) {
//               setPreferredPageSize(Math.min(val, maxAllowedSize));
//             }
//           }}
//           className="h-8 rounded-lg border border-slate-300 bg-slate-50/70 px-2.5 text-xs font-semibold text-slate-800 focus:border-emerald-600 focus:outline-none"
//         >
//           {sizeOptions.map((sz) => (
//             <option key={sz} value={String(sz)}>
//               {sz}
//             </option>
//           ))}
//         </select>

//         {canResetRows && (
//           <button
//             type="button"
//             onClick={resetRowsPerPage}
//             className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
//           >
//             <FaArrowRotateLeft className="h-3.5 w-3.5" />
//             <span>Reset</span>
//           </button>
//         )}

//         <span className="hidden sm:inline text-slate-300">|</span>

//         <span className="tabular-nums text-slate-500">
//           Showing{" "}
//           <strong className="font-semibold text-slate-800">{startIdx}</strong>–
//           <strong className="font-semibold text-slate-800">{endIdx}</strong> of{" "}
//           <strong className="font-semibold text-slate-800">{safeTotal}</strong>
//         </span>
//       </div>

//       <div className="flex items-center justify-center gap-2">
//         <span className="text-xs font-medium text-slate-600 tabular-nums">
//           Page <strong className="font-bold text-slate-900">{currentPage}</strong>{" "}
//           of <strong className="font-bold text-slate-900">{totalPages}</strong>
//         </span>

//         <div className="inline-flex items-center gap-1">
//           <button
//             type="button"
//             disabled={currentPage <= 1 || safeTotal === 0}
//             onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
//             className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
//           >
//             Prev
//           </button>
//           <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-lg bg-emerald-600 px-2 text-xs font-bold text-white tabular-nums">
//             {currentPage}
//           </span>
//           <button
//             type="button"
//             disabled={currentPage >= totalPages || safeTotal === 0}
//             onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
//             className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
//           >
//             Next
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }































"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  LuMail,
  LuPhone,
  LuCalendar,
  LuTrash2,
} from "react-icons/lu";
import UserFilterOption from "@/components/ui/UserFilterOption";
import { useUserCatalogStore } from "@/store/zustand/useUserCatalogStore";
import Pagination from "@/components/ui/Pagination";

const AVATAR_COLORS = [
  "bg-emerald-600 text-white",
  "bg-indigo-600 text-white",
  "bg-amber-600 text-white",
  "bg-sky-600 text-white",
  "bg-rose-600 text-white",
];

const MIN_ITEMS_FOR_PAGINATION = 10;

function getInitials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getStatusBadge(status) {
  if (status === "Suspended") {
    return "bg-rose-50 text-rose-700 ring-1 ring-rose-600/20";
  }
  if (status === "Inactive") {
    return "bg-amber-50 text-amber-700 ring-1 ring-amber-600/20";
  }
  return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20";
}

function formatDateText(isoDate) {
  if (!isoDate) return "—";
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toISOString().slice(0, 10);
}

export default function UserTable({
  users = [],
  filterMeta = {},
  defaultPageSize = 5,
  onDeleteUser,
  onDeleteSelectedUsers,
}) {
  const [items, setItems] = useState(users);

  useEffect(() => {
    setItems(users);
  }, [users]);

  const filters = useUserCatalogStore((s) => s.filters);
  const currentPage = useUserCatalogStore((s) => s.currentPage);
  const storeDefaultPageSize = useUserCatalogStore((s) => s.defaultPageSize);
  const preferredPageSize = useUserCatalogStore((s) => s.preferredPageSize);
  const selectedIds = useUserCatalogStore((s) => s.selectedIds);
  const initUserDefaults = useUserCatalogStore((s) => s.initUserDefaults);
  const setFilters = useUserCatalogStore((s) => s.setFilters);
  const setCurrentPage = useUserCatalogStore((s) => s.setCurrentPage);
  const setPreferredPageSize = useUserCatalogStore((s) => s.setPreferredPageSize);
  const resetRowsPerPage = useUserCatalogStore((s) => s.resetRowsPerPage);
  const resetAllUserState = useUserCatalogStore((s) => s.resetAllUserState);
  const toggleSelectUser = useUserCatalogStore((s) => s.toggleSelectUser);
  const setSelectedIds = useUserCatalogStore((s) => s.setSelectedIds);

  useEffect(() => {
    initUserDefaults(defaultPageSize);
  }, [defaultPageSize, initUserDefaults]);

  const columns = useMemo(() => {
    if (
      Array.isArray(filterMeta?.availableColumns) &&
      filterMeta.availableColumns.length > 0
    ) {
      return filterMeta.availableColumns;
    }
    return [
      { key: "user", label: "User", required: true },
      { key: "role", label: "Role", required: false },
      { key: "phone", label: "Phone No", required: false },
      { key: "orders", label: "Orders", required: false },
      { key: "status", label: "Status", required: false },
      { key: "createdAt", label: "Created Date", required: false },
    ];
  }, [filterMeta]);

  const [visibleColumns, setVisibleColumns] = useState(() => {
    const map = {};
    for (const col of columns) {
      map[col.key] = true;
    }
    return map;
  });

  useEffect(() => {
    setVisibleColumns((prev) => {
      const next = { ...prev };
      for (const col of columns) {
        if (next[col.key] === undefined) {
          next[col.key] = true;
        }
      }
      return next;
    });
  }, [columns]);

  const roleOptions = useMemo(() => {
    if (Array.isArray(filterMeta?.roles)) return filterMeta.roles;
    return Array.from(new Set(items.map((u) => u.role).filter(Boolean)));
  }, [filterMeta, items]);

  const statusOptions = useMemo(() => {
    if (Array.isArray(filterMeta?.statuses)) return filterMeta.statuses;
    return Array.from(new Set(items.map((u) => u.status).filter(Boolean)));
  }, [filterMeta, items]);

  const filteredUsers = useMemo(() => {
    const q = (filters.search || "").trim().toLowerCase();

    const minBoundOrd = Number(filterMeta?.minAvailableOrders) || 0;
    const maxBoundOrd = Number(filterMeta?.maxAvailableOrders) || 0;
    const minOrd =
      filters.minOrders !== "" && !Number.isNaN(Number(filters.minOrders))
        ? Number(filters.minOrders)
        : null;
    const maxOrd =
      filters.maxOrders !== "" && !Number.isNaN(Number(filters.maxOrders))
        ? Number(filters.maxOrders)
        : null;

    const invalidOrders =
      (minOrd !== null && (minOrd < minBoundOrd || minOrd > maxBoundOrd)) ||
      (maxOrd !== null && (maxOrd < minBoundOrd || maxOrd > maxBoundOrd)) ||
      (minOrd !== null && maxOrd !== null && minOrd > maxOrd);

    const invalidDate =
      (Boolean(filters.fromDate) &&
        Boolean(filterMeta?.minAvailableDate) &&
        filters.fromDate < filterMeta.minAvailableDate) ||
      (Boolean(filters.toDate) &&
        Boolean(filterMeta?.maxAvailableDate) &&
        filters.toDate > filterMeta.maxAvailableDate) ||
      (Boolean(filters.fromDate) &&
        Boolean(filters.toDate) &&
        filters.fromDate > filters.toDate);

    const matched = items.filter((u) => {
      if (filters.role !== "all" && u.role !== filters.role) return false;
      if (filters.status !== "all" && u.status !== filters.status) return false;

      if (!invalidOrders) {
        const ord = Number(u.ordersCount) || 0;
        if (minOrd !== null && ord < minOrd) return false;
        if (maxOrd !== null && ord > maxOrd) return false;
      }

      if (!invalidDate) {
        const d = u.createdDate || "";
        if (filters.fromDate && d && d < filters.fromDate) return false;
        if (filters.toDate && d && d > filters.toDate) return false;
      }

      if (q) {
        const haystack = `${u.name} ${u.email} ${u.phone} ${u.role}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    if (filters.sortBy === "newest") {
      return [...matched].sort((a, b) =>
        String(b.createdAt || "").localeCompare(String(a.createdAt || ""))
      );
    }
    if (filters.sortBy === "oldest") {
      return [...matched].sort((a, b) =>
        String(a.createdAt || "").localeCompare(String(b.createdAt || ""))
      );
    }
    if (filters.sortBy === "name_asc") {
      return [...matched].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (filters.sortBy === "orders_desc") {
      return [...matched].sort(
        (a, b) => (Number(b.ordersCount) || 0) - (Number(a.ordersCount) || 0)
      );
    }

    return matched;
  }, [items, filters, filterMeta]);

  const showPagination = filteredUsers.length >= MIN_ITEMS_FOR_PAGINATION;

  const effectivePageSize = showPagination
    ? filteredUsers.length > 0
      ? Math.min(preferredPageSize, filteredUsers.length)
      : preferredPageSize
    : Math.max(1, filteredUsers.length);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredUsers.length / effectivePageSize)
  );
  const safePage = showPagination
    ? Math.min(Math.max(1, currentPage), totalPages)
    : 1;

  useEffect(() => {
    if (currentPage !== safePage) {
      setCurrentPage(safePage);
    }
  }, [currentPage, safePage, setCurrentPage]);

  const paginatedUsers = useMemo(() => {
    if (!showPagination) return filteredUsers;
    const start = (safePage - 1) * effectivePageSize;
    return filteredUsers.slice(start, start + effectivePageSize);
  }, [filteredUsers, showPagination, safePage, effectivePageSize]);

  const showCol = (key) => {
    if (key === "user") return true;
    return visibleColumns[key] !== false;
  };

  const totalColSpan = useMemo(() => {
    let count = 2; // checkbox + user
    for (const col of columns) {
      if (col.key !== "user" && showCol(col.key)) count += 1;
    }
    count += 1; // action
    return count;
  }, [columns, visibleColumns]);

  const allVisibleSelected = useMemo(
    () =>
      paginatedUsers.length > 0 &&
      paginatedUsers.every((u) => selectedIds.includes(u.id)),
    [paginatedUsers, selectedIds]
  );

  const handleToggleAllVisible = () => {
    if (allVisibleSelected) {
      const visSet = new Set(paginatedUsers.map((u) => u.id));
      setSelectedIds(selectedIds.filter((id) => !visSet.has(id)));
    } else {
      const merged = new Set([
        ...selectedIds,
        ...paginatedUsers.map((u) => u.id),
      ]);
      setSelectedIds(Array.from(merged));
    }
  };

  const handleSingleDelete = (userId) => {
    setItems((prev) => prev.filter((u) => u.id !== userId));
    setSelectedIds(selectedIds.filter((id) => id !== userId));
    onDeleteUser?.(userId);
  };

  const handleBulkDelete = () => {
    if (selectedIds.length === 0) return;
    const idSet = new Set(selectedIds);
    setItems((prev) => prev.filter((u) => !idSet.has(u.id)));
    onDeleteSelectedUsers?.(selectedIds);
    setSelectedIds([]);
  };

  const handleResetAll = () => {
    resetAllUserState();
    const resetCols = {};
    for (const col of columns) resetCols[col.key] = true;
    setVisibleColumns(resetCols);
  };

  const handleResetRowsPerPage = () => {
    if (typeof resetRowsPerPage === "function") {
      resetRowsPerPage();
    } else {
      setPreferredPageSize(storeDefaultPageSize ?? defaultPageSize);
      setCurrentPage(1);
    }
  };

  const handleToggleColumn = (key) => {
    const meta = columns.find((c) => c.key === key);
    if (meta?.required) return;
    setVisibleColumns((prev) => ({
      ...prev,
      [key]: prev[key] === false ? true : false,
    }));
  };

  const handleResetColumns = () => {
    const resetCols = {};
    for (const col of columns) resetCols[col.key] = true;
    setVisibleColumns(resetCols);
  };

  return (
    <div className="space-y-3.5">
      <UserFilterOption
        totalCount={items.length}
        filteredCount={filteredUsers.length}
        selectedCount={selectedIds.length}
        onBulkDelete={handleBulkDelete}
        filters={filters}
        onFiltersChange={setFilters}
        onReset={handleResetAll}
        roleOptions={roleOptions}
        statusOptions={statusOptions}
        minAvailableOrders={filterMeta?.minAvailableOrders ?? 0}
        maxAvailableOrders={filterMeta?.maxAvailableOrders ?? 0}
        minAvailableDate={filterMeta?.minAvailableDate ?? ""}
        maxAvailableDate={filterMeta?.maxAvailableDate ?? ""}
        columns={columns}
        visibleColumns={visibleColumns}
        onToggleColumn={handleToggleColumn}
        onResetColumns={handleResetColumns}
      />

      {/* Desktop & Tablet Responsive Table */}
      <div className="hidden md:block overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/90 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                <th className="w-11 px-4 py-3.5">
                  <input
                    type="checkbox"
                    checked={allVisibleSelected}
                    onChange={handleToggleAllVisible}
                    aria-label="Select all visible users"
                    className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600/30"
                  />
                </th>
                <th className="px-4 py-3.5">User</th>
                {showCol("role") && <th className="px-4 py-3.5">Role</th>}
                {showCol("phone") && (
                  <th className="px-4 py-3.5">User Phone No</th>
                )}
                {showCol("orders") && <th className="px-4 py-3.5">Orders</th>}
                {showCol("status") && <th className="px-4 py-3.5">Status</th>}
                {showCol("createdAt") && (
                  <th className="px-4 py-3.5">Created</th>
                )}
                <th className="px-4 py-3.5 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm">
              {paginatedUsers.length === 0 ? (
                <tr>
                  <td
                    colSpan={totalColSpan}
                    className="px-6 py-10 text-center text-sm text-slate-500"
                  >
                    No matching users found.
                  </td>
                </tr>
              ) : (
                paginatedUsers.map((user, idx) => {
                  const checked = selectedIds.includes(user.id);
                  const badgeTone = AVATAR_COLORS[idx % AVATAR_COLORS.length];

                  return (
                    <tr
                      key={user.id}
                      className={`transition-colors hover:bg-slate-50/90 ${
                        checked ? "bg-emerald-50/35" : ""
                      }`}
                    >
                      <td className="px-4 py-3.5">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleSelectUser(user.id)}
                          aria-label={`Select ${user.name}`}
                          className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600/30"
                        />
                      </td>

                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          {user.avatarUrl ? (
                            <img
                              src={user.avatarUrl}
                              alt={user.name}
                              loading="lazy"
                              className="h-10 w-10 shrink-0 rounded-xl border border-slate-200 object-cover"
                            />
                          ) : (
                            <div
                              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${badgeTone}`}
                            >
                              {getInitials(user.name)}
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-slate-900">
                              {user.name}
                            </p>
                            <p className="flex items-center gap-1 truncate text-xs text-slate-500">
                              <LuMail className="h-3 w-3 shrink-0 text-slate-400" />
                              <span className="truncate">
                                {user.email || "—"}
                              </span>
                            </p>
                          </div>
                        </div>
                      </td>

                      {showCol("role") && (
                        <td className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold text-slate-700">
                          {user.role}
                        </td>
                      )}

                      {showCol("phone") && (
                        <td className="whitespace-nowrap px-4 py-3.5 text-xs text-slate-700 tabular-nums">
                          <span className="inline-flex items-center gap-1.5">
                            <LuPhone className="h-3.5 w-3.5 text-slate-400" />
                            <span>{user.phone || "—"}</span>
                          </span>
                        </td>
                      )}

                      {showCol("orders") && (
                        <td className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold text-slate-800 tabular-nums">
                          {user.ordersCount.toLocaleString("en-US")}
                        </td>
                      )}

                      {showCol("status") && (
                        <td className="whitespace-nowrap px-4 py-3.5">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusBadge(
                              user.status
                            )}`}
                          >
                            {user.status}
                          </span>
                        </td>
                      )}

                      {showCol("createdAt") && (
                        <td className="whitespace-nowrap px-4 py-3.5 text-xs text-slate-600 tabular-nums">
                          <span className="inline-flex items-center gap-1.5">
                            <LuCalendar className="h-3.5 w-3.5 text-slate-400" />
                            <span>{formatDateText(user.createdAt)}</span>
                          </span>
                        </td>
                      )}

                      <td className="whitespace-nowrap px-4 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleSingleDelete(user.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50/60 px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wide text-rose-600 transition hover:bg-rose-600 hover:text-white"
                        >
                          <LuTrash2 className="h-3.5 w-3.5" />
                          <span>Delete</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Responsive Card List */}
      <div className="space-y-2.5 md:hidden">
        {paginatedUsers.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
            No matching users found.
          </div>
        ) : (
          paginatedUsers.map((user, idx) => {
            const checked = selectedIds.includes(user.id);
            const badgeTone = AVATAR_COLORS[idx % AVATAR_COLORS.length];

            return (
              <div
                key={user.id}
                className={`rounded-2xl border bg-white p-3.5 shadow-2xs transition ${
                  checked
                    ? "border-emerald-300 bg-emerald-50/20"
                    : "border-slate-200/90"
                }`}
              >
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleSelectUser(user.id)}
                      aria-label={`Select ${user.name}`}
                      className="h-4 w-4 shrink-0 rounded border-slate-300 text-emerald-600"
                    />
                    {user.avatarUrl ? (
                      <img
                        src={user.avatarUrl}
                        alt={user.name}
                        loading="lazy"
                        className="h-10 w-10 shrink-0 rounded-xl border border-slate-200 object-cover"
                      />
                    ) : (
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${badgeTone}`}
                      >
                        {getInitials(user.name)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-900">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {user.email || "—"}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSingleDelete(user.id)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-bold uppercase text-rose-600 hover:bg-rose-600 hover:text-white"
                  >
                    <LuTrash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs text-slate-600">
                  <span>{user.phone || "—"}</span>
                  <span className="tabular-nums">
                    {formatDateText(user.createdAt)}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${getStatusBadge(
                      user.status
                    )}`}
                  >
                    {user.status}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Show Pagination only when filteredUsers.length >= 10 */}
      {showPagination && (
        <Pagination
          totalItems={filteredUsers.length}
          page={safePage}
          pageSize={effectivePageSize}
          defaultPageSize={storeDefaultPageSize ?? defaultPageSize}
          idPrefix="users-pagination"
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