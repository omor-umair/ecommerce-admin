// "use client";

// import React, { useEffect, useState } from "react";
// import Link from "next/link";
// import {
//   LuArrowLeft,
//   LuCheck,
//   LuCircleAlert,
//   LuFolder,
//   LuImagePlus,
//   LuSave,
// } from "react-icons/lu";
// import { useCategoryCatalogStore } from "@/store/zustand/useCategoryCatalogStore";
// import {
//   generateSlug,
//   updateCategoryRecord,
// } from "@/features/categories/aip/categoryService";

// export default function EditCategoryForm({ category, className = "" }) {
//   const prependCategory = useCategoryCatalogStore((s) => s.prependCategory);

//   const [form, setForm] = useState(() => ({
//     name: category?.name || "",
//     slug: category?.slug || "",
//     description: category?.description || "",
//     image: category?.image || "",
//     status: category?.status === "Inactive" ? "Inactive" : "Active",
//     isFeatured: Boolean(category?.isFeatured),
//     sortOrder: String(category?.sortOrder ?? 1),
//   }));

//   const [errors, setErrors] = useState({});
//   const [isSaving, setIsSaving] = useState(false);
//   const [statusMessage, setStatusMessage] = useState("");
//   const [errorMessage, setErrorMessage] = useState("");

//   useEffect(() => {
//     if (!category) return;
//     setForm({
//       name: category.name || "",
//       slug: category.slug || "",
//       description: category.description || "",
//       image: category.image || "",
//       status: category.status === "Inactive" ? "Inactive" : "Active",
//       isFeatured: Boolean(category.isFeatured),
//       sortOrder: String(category.sortOrder ?? 1),
//     });
//     setErrors({});
//     setStatusMessage("");
//     setErrorMessage("");
//   }, [category]);

//   if (!category) {
//     return (
//       <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center space-y-3">
//         <p className="text-sm font-semibold text-slate-800">
//           Category not found.
//         </p>
//         <Link
//           href="/categories"
//           className="inline-flex h-9 items-center justify-center rounded-xl bg-emerald-600 px-4 text-xs font-semibold text-white hover:bg-emerald-700"
//         >
//           Back to All Categories
//         </Link>
//       </div>
//     );
//   }

//   const handleFieldChange = (field, value) => {
//     setForm((prev) => ({ ...prev, [field]: value }));
//     setErrors((prev) => {
//       if (!prev[field]) return prev;
//       const next = { ...prev };
//       delete next[field];
//       return next;
//     });
//     setErrorMessage("");
//     setStatusMessage("");
//   };

//   const handleFilePick = (e) => {
//     const file = e.target.files?.[0];
//     if (!file || !file.type.startsWith("image/")) return;
//     const reader = new FileReader();
//     reader.onload = () => {
//       if (typeof reader.result === "string") {
//         handleFieldChange("image", reader.result);
//       }
//     };
//     reader.readAsDataURL(file);
//     e.target.value = "";
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (isSaving) return;

//     setIsSaving(true);
//     setStatusMessage("");
//     setErrorMessage("");

//     try {
//       const result = await updateCategoryRecord(category.id, {
//         ...form,
//         productCount: category.productCount ?? 0,
//       });

//       if (!result.ok) {
//         setErrors(result.errors);
//         setErrorMessage(result.message || "Please fix the highlighted fields.");
//         return;
//       }

//       prependCategory({
//         ...result.category,
//         productCount: category.productCount ?? 0,
//       });
//       setStatusMessage(result.message);
//     } catch {
//       setErrorMessage("Failed to update category.");
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   return (
//     <div className={`space-y-5 ${className}`}>
//       <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//         <div>
//           <Link
//             href="/categories"
//             className="mb-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-slate-900"
//           >
//             <LuArrowLeft className="h-3.5 w-3.5" />
//             <span>Back to All Categories</span>
//           </Link>
//           <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
//             Edit Category
//           </h1>
//           <p className="text-xs sm:text-sm text-slate-500">
//             Update details for{" "}
//             <strong className="font-semibold text-slate-800">
//               {category.name}
//             </strong>
//             .
//           </p>
//         </div>
//       </div>

//       {statusMessage && (
//         <div
//           role="status"
//           className="flex flex-col gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/90 p-4 text-sm text-emerald-900 sm:flex-row sm:items-center sm:justify-between"
//         >
//           <div className="flex items-center gap-2.5">
//             <LuCheck className="h-4 w-4 shrink-0 text-emerald-600" />
//             <span className="font-medium">{statusMessage}</span>
//           </div>
//           <Link
//             href="/categories"
//             className="inline-flex shrink-0 items-center justify-center rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
//           >
//             Back to List
//           </Link>
//         </div>
//       )}

//       {errorMessage && (
//         <div
//           role="alert"
//           className="flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50/90 p-4 text-sm font-medium text-rose-800"
//         >
//           <LuCircleAlert className="h-4 w-4 shrink-0 text-rose-600" />
//           <span>{errorMessage}</span>
//         </div>
//       )}

//       <form onSubmit={handleSubmit} noValidate className="space-y-5">
//         <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
//           <div className="space-y-5 xl:col-span-2">
//             <section className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-2xs space-y-4">
//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                 <div>
//                   <label
//                     htmlFor="edit-cat-name"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Category Name <span className="text-rose-600">*</span>
//                   </label>
//                   <input
//                     id="edit-cat-name"
//                     type="text"
//                     value={form.name}
//                     onChange={(e) => handleFieldChange("name", e.target.value)}
//                     className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
//                       errors.name
//                         ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
//                         : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
//                     }`}
//                   />
//                   {errors.name && (
//                     <p className="mt-1 text-xs font-medium text-rose-600">
//                       {errors.name}
//                     </p>
//                   )}
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="edit-cat-slug"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Slug <span className="text-rose-600">*</span>
//                   </label>
//                   <input
//                     id="edit-cat-slug"
//                     type="text"
//                     value={form.slug}
//                     onChange={(e) =>
//                       handleFieldChange("slug", generateSlug(e.target.value))
//                     }
//                     className={`h-10 w-full rounded-xl border px-3.5 font-mono text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
//                       errors.slug
//                         ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
//                         : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
//                     }`}
//                   />
//                   {errors.slug && (
//                     <p className="mt-1 text-xs font-medium text-rose-600">
//                       {errors.slug}
//                     </p>
//                   )}
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="edit-cat-status"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Status
//                   </label>
//                   <select
//                     id="edit-cat-status"
//                     value={form.status}
//                     onChange={(e) => handleFieldChange("status", e.target.value)}
//                     className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3 text-sm font-medium text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
//                   >
//                     <option value="Active">Active</option>
//                     <option value="Inactive">Inactive</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="edit-cat-order"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Sort Order
//                   </label>
//                   <input
//                     id="edit-cat-order"
//                     type="number"
//                     min="0"
//                     step="1"
//                     value={form.sortOrder}
//                     onChange={(e) =>
//                       handleFieldChange("sortOrder", e.target.value)
//                     }
//                     className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 text-sm text-slate-900 tabular-nums focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label
//                   htmlFor="edit-cat-desc"
//                   className="mb-1.5 block text-xs font-semibold text-slate-700"
//                 >
//                   Description (Optional)
//                 </label>
//                 <textarea
//                   id="edit-cat-desc"
//                   rows={3}
//                   value={form.description}
//                   onChange={(e) =>
//                     handleFieldChange("description", e.target.value)
//                   }
//                   className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-3.5 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
//                 />
//               </div>

//               <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5">
//                 <span className="text-xs font-semibold text-slate-800">
//                   Featured Category
//                 </span>
//                 <input
//                   type="checkbox"
//                   checked={form.isFeatured}
//                   onChange={(e) =>
//                     handleFieldChange("isFeatured", e.target.checked)
//                   }
//                   className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600/30"
//                 />
//               </label>
//             </section>
//           </div>

//           <div className="space-y-5">
//             <section className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-2xs space-y-3.5">
//               <h2 className="text-base font-bold text-slate-900">
//                 Category Image
//               </h2>

//               <input
//                 type="text"
//                 value={form.image}
//                 onChange={(e) => handleFieldChange("image", e.target.value)}
//                 placeholder="/categories/fruits.jpg or https://..."
//                 className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3 text-xs sm:text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
//               />

//               <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-3 py-2.5 text-xs font-semibold text-slate-700 hover:border-emerald-500 hover:bg-emerald-50/40">
//                 <LuImagePlus className="h-4 w-4 text-emerald-600" />
//                 <span>Replace Image File</span>
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={handleFilePick}
//                   className="hidden"
//                 />
//               </label>

//               <div className="flex h-40 w-full items-center justify-center overflow-hidden rounded-xl border border-dashed border-slate-200 bg-slate-50">
//                 {form.image ? (
//                   <img
//                     src={form.image}
//                     alt={form.name || "Category preview"}
//                     className="h-full w-full object-cover"
//                   />
//                 ) : (
//                   <LuFolder className="h-6 w-6 text-slate-400" />
//                 )}
//               </div>
//             </section>
//           </div>
//         </div>

//         <div className="flex flex-col-reverse gap-2.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs sm:flex-row sm:items-center sm:justify-end">
//           <Link
//             href="/categories"
//             className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-4 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-100"
//           >
//             Cancel
//           </Link>

//           <button
//             type="submit"
//             disabled={isSaving}
//             className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-xs sm:text-sm font-semibold text-white shadow-2xs hover:bg-emerald-700 disabled:opacity-50"
//           >
//             <LuSave className="h-4 w-4" />
//             <span>{isSaving ? "Updating..." : "Update Category"}</span>
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }



































"use client";

import React, { useState } from "react"; // ✅ useEffect সরানো হয়েছে
import Link from "next/link";
import {
  LuArrowLeft,
  LuCheck,
  LuCircleAlert,
  LuFolder,
  LuImagePlus,
  LuSave,
} from "react-icons/lu";
import { useCategoryCatalogStore } from "@/store/zustand/useCategoryCatalogStore";
// import {
//   generateSlug,
//   updateCategoryRecord,
// } from "@/features/categories/aip/categoryService";
import { generateSlug } from "@/features/dashboard/aip/categoryHelpers";
import { updateCategoryRecord, fetchCategoryById } from "@/features/dashboard/aip/categoryService";


export default function EditCategoryForm({ category, className = "" }) {
  const prependCategory = useCategoryCatalogStore((s) => s.prependCategory);

  // ✅ useState-এর lazy initializer দিয়ে সরাসরি initial state সেট করা হলো
  const [form, setForm] = useState(() => ({
    name: category?.name || "",
    slug: category?.slug || "",
    description: category?.description || "",
    image: category?.image || "",
    status: category?.status === "Inactive" ? "Inactive" : "Active",
    isFeatured: Boolean(category?.isFeatured),
    sortOrder: String(category?.sortOrder ?? 1),
  }));

  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // ❌ useEffect সরিয়ে ফেলা হয়েছে (এরর দিচ্ছিল)

  if (!category) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center space-y-3">
        <p className="text-sm font-semibold text-slate-800">
          Category not found.
        </p>
        <Link
          href="/categories"
          className="inline-flex h-9 items-center justify-center rounded-xl bg-emerald-600 px-4 text-xs font-semibold text-white hover:bg-emerald-700"
        >
          Back to All Categories
        </Link>
      </div>
    );
  }

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setErrorMessage("");
    setStatusMessage("");
  };

  const handleFilePick = (e) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        handleFieldChange("image", reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSaving) return;

    setIsSaving(true);
    setStatusMessage("");
    setErrorMessage("");

    try {
      const result = await updateCategoryRecord(category.id, {
        ...form,
        productCount: category.productCount ?? 0,
      });

      if (!result.ok) {
        setErrors(result.errors);
        setErrorMessage(result.message || "Please fix the highlighted fields.");
        return;
      }

      prependCategory({
        ...result.category,
        productCount: category.productCount ?? 0,
      });
      setStatusMessage(result.message);
    } catch {
      setErrorMessage("Failed to update category.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className={`space-y-5 ${className}`}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href="/categories"
            className="mb-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-slate-900"
          >
            <LuArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Categories</span>
          </Link>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Edit Category
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Update details for{" "}
            <strong className="font-semibold text-slate-800">
              {category.name}
            </strong>
            .
          </p>
        </div>
      </div>

      {statusMessage && (
        <div
          role="status"
          className="flex flex-col gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/90 p-4 text-sm text-emerald-900 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-2.5">
            <LuCheck className="h-4 w-4 shrink-0 text-emerald-600" />
            <span className="font-medium">{statusMessage}</span>
          </div>
          <Link
            href="/categories"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            Back to List
          </Link>
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50/90 p-4 text-sm font-medium text-rose-800"
        >
          <LuCircleAlert className="h-4 w-4 shrink-0 text-rose-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          <div className="space-y-5 xl:col-span-2">
            <section className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-2xs space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="edit-cat-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Category Name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="edit-cat-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => handleFieldChange("name", e.target.value)}
                    className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.name
                        ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
                        : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="edit-cat-slug"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Slug <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="edit-cat-slug"
                    type="text"
                    value={form.slug}
                    onChange={(e) =>
                      handleFieldChange("slug", generateSlug(e.target.value))
                    }
                    className={`h-10 w-full rounded-xl border px-3.5 font-mono text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.slug
                        ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
                        : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
                    }`}
                  />
                  {errors.slug && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.slug}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="edit-cat-status"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Status
                  </label>
                  <select
                    id="edit-cat-status"
                    value={form.status}
                    onChange={(e) => handleFieldChange("status", e.target.value)}
                    className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3 text-sm font-medium text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="edit-cat-order"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Sort Order
                  </label>
                  <input
                    id="edit-cat-order"
                    type="number"
                    min="0"
                    step="1"
                    value={form.sortOrder}
                    onChange={(e) =>
                      handleFieldChange("sortOrder", e.target.value)
                    }
                    className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 text-sm text-slate-900 tabular-nums focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="edit-cat-desc"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Description (Optional)
                </label>
                <textarea
                  id="edit-cat-desc"
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    handleFieldChange("description", e.target.value)
                  }
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-3.5 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5">
                <span className="text-xs font-semibold text-slate-800">
                  Featured Category
                </span>
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) =>
                    handleFieldChange("isFeatured", e.target.checked)
                  }
                  className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600/30"
                />
              </label>
            </section>
          </div>

          <div className="space-y-5">
            <section className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-2xs space-y-3.5">
              <h2 className="text-base font-bold text-slate-900">
                Category Image
              </h2>

              <input
                type="text"
                value={form.image}
                onChange={(e) => handleFieldChange("image", e.target.value)}
                placeholder="/categories/fruits.jpg or https://..."
                className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3 text-xs sm:text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />

              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-3 py-2.5 text-xs font-semibold text-slate-700 hover:border-emerald-500 hover:bg-emerald-50/40">
                <LuImagePlus className="h-4 w-4 text-emerald-600" />
                <span>Replace Image File</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFilePick}
                  className="hidden"
                />
              </label>

              <div className="flex h-40 w-full items-center justify-center overflow-hidden rounded-xl border border-dashed border-slate-200 bg-slate-50">
                {form.image ? (
                  <img
                    src={form.image}
                    alt={form.name || "Category preview"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <LuFolder className="h-6 w-6 text-slate-400" />
                )}
              </div>
            </section>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-2.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs sm:flex-row sm:items-center sm:justify-end">
          <Link
            href="/categories"
            className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-4 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-xs sm:text-sm font-semibold text-white shadow-2xs hover:bg-emerald-700 disabled:opacity-50"
          >
            <Link href='/categories'>
            <LuSave className="h-4 w-4" />
            <span>{isSaving ? "Updating..." : "Update Category"}</span>
            </Link>
          </button>
        </div>
      </form>
    </div>
  );
}