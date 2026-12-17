// "use client";

// import React, { useEffect } from "react";
// import Link from "next/link";
// import {
//   LuArrowLeft,
//   LuCheck,
//   LuCircleAlert,
//   LuFolderPlus,
//   LuImagePlus,
//   LuRotateCcw,
//   LuSave,
// } from "react-icons/lu";
// import { useCategoryCatalogStore } from "@/store/zustand/useCategoryCatalogStore";
// // import {
// //   createCategoryRecord,
// //   generateSlug,
// //   updateCategoryRecord,
// // } from "@/features/dashboard/aip/categoryService";
// import { generateSlug } from "@/features/dashboard/aip/categoryHelpers";
// import { createCategoryRecord } from "@/features/dashboard/aip/categoryService";
// import { updateCategoryRecord, fetchCategoryById } from "@/features/dashboard/aip/categoryService";
// export default function AddCategoryForm({
//   mode = "create",
//   initialCategory = null,
//   className = "",
// }) {
//   const storeMode = useCategoryCatalogStore((s) => s.mode);
//   const editingCategoryId = useCategoryCatalogStore((s) => s.editingCategoryId);
//   const form = useCategoryCatalogStore((s) => s.form);
//   const hasChanges = useCategoryCatalogStore((s) => s.hasChanges);
//   const errors = useCategoryCatalogStore((s) => s.errors);
//   const isSubmitting = useCategoryCatalogStore((s) => s.isSubmitting);
//   const submitError = useCategoryCatalogStore((s) => s.submitError);
//   const createdCategory = useCategoryCatalogStore((s) => s.createdCategory);
//   const updatedCategory = useCategoryCatalogStore((s) => s.updatedCategory);

//   const initCreateMode = useCategoryCatalogStore((s) => s.initCreateMode);
//   const initEditMode = useCategoryCatalogStore((s) => s.initEditMode);
//   const setFormField = useCategoryCatalogStore((s) => s.setFormField);
//   const patchForm = useCategoryCatalogStore((s) => s.patchForm);
//   const markSavedSnapshot = useCategoryCatalogStore((s) => s.markSavedSnapshot);
//   const upsertCategoryLocal = useCategoryCatalogStore(
//     (s) => s.upsertCategoryLocal
//   );
//   const setErrors = useCategoryCatalogStore((s) => s.setErrors);
//   const setIsSubmitting = useCategoryCatalogStore((s) => s.setIsSubmitting);
//   const setSubmitError = useCategoryCatalogStore((s) => s.setSubmitError);
//   const setCreatedCategory = useCategoryCatalogStore((s) => s.setCreatedCategory);
//   const setUpdatedCategory = useCategoryCatalogStore((s) => s.setUpdatedCategory);
//   const resetCategoryForm = useCategoryCatalogStore((s) => s.resetCategoryForm);

//   const isEditMode = mode === "edit";

//   useEffect(() => {
//     if (isEditMode && initialCategory) {
//       initEditMode(initialCategory);
//     } else if (!isEditMode) {
//       initCreateMode();
//     }
//   }, [isEditMode, initialCategory, initEditMode, initCreateMode]);

//   if (isEditMode && !initialCategory) {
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

//   const handleNameChange = (e) => {
//     const nextName = e.target.value;
//     if (!form.slugManual) {
//       patchForm({
//         name: nextName,
//         slug: generateSlug(nextName),
//       });
//     } else {
//       setFormField("name", nextName);
//     }
//   };

//   const handleSlugChange = (e) => {
//     patchForm({
//       slug: generateSlug(e.target.value),
//       slugManual: true,
//     });
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files?.[0];
//     if (!file || !file.type.startsWith("image/")) return;
//     const reader = new FileReader();
//     reader.onload = () => {
//       if (typeof reader.result === "string") {
//         setFormField("image", reader.result);
//       }
//     };
//     reader.readAsDataURL(file);
//     e.target.value = "";
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (isSubmitting) return;
//     if (isEditMode && !hasChanges) return;

//     setIsSubmitting(true);
//     setSubmitError("");
//     setCreatedCategory(null);
//     setUpdatedCategory(null);

//     try {
//       if (isEditMode) {
//         const targetId = editingCategoryId ?? initialCategory.id;
//         const result = await updateCategoryRecord(targetId, {
//           ...form,
//           productCount: initialCategory.productCount ?? 0,
//         });

//         if (!result.ok) {
//           setErrors(result.errors);
//           setSubmitError(result.message || "Please fix the highlighted fields.");
//           return;
//         }

//         const mergedCategory = {
//           ...result.category,
//           productCount: initialCategory.productCount ?? 0,
//         };
//         upsertCategoryLocal(mergedCategory);
//         markSavedSnapshot();
//         setUpdatedCategory(mergedCategory);
//       } else {
//         const result = await createCategoryRecord(form);

//         if (!result.ok) {
//           setErrors(result.errors);
//           setSubmitError(result.message || "Please check the form fields.");
//           return;
//         }

//         upsertCategoryLocal(result.category);
//         resetCategoryForm();
//         setCreatedCategory(result.category);
//       }
//     } catch {
//       setSubmitError(
//         isEditMode
//           ? "Failed to update category. Please try again."
//           : "Failed to create category. Please try again."
//       );
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const isSaveDisabled = isSubmitting || (isEditMode && !hasChanges);

//   return (
//     <div className={`space-y-5 ${className}`}>
//       {/* Header */}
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
//             {isEditMode ? "Edit Category" : "Add Category"}
//           </h1>
//           <p className="text-xs sm:text-sm text-slate-500">
//             {isEditMode
//               ? `Editing "${initialCategory.name}" — make changes to enable Save.`
//               : "Create a new product category with slug, status, display order, and image."}
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={resetCategoryForm}
//           disabled={isSubmitting || (isEditMode && !hasChanges)}
//           className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
//         >
//           <LuRotateCcw className="h-4 w-4" />
//           <span>{isEditMode ? "Revert Changes" : "Reset"}</span>
//         </button>
//       </div>

//       {/* Created Banner */}
//       {createdCategory && storeMode === "create" && (
//         <div
//           role="status"
//           className="flex flex-col gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/90 p-4 text-sm text-emerald-900 sm:flex-row sm:items-center sm:justify-between"
//         >
//           <div className="flex items-start gap-2.5">
//             <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
//               <LuCheck className="h-3.5 w-3.5" />
//             </span>
//             <div>
//               <p className="font-semibold">
//                 Created &ldquo;{createdCategory.name}&rdquo; (
//                 <span className="font-mono text-xs">{createdCategory.slug}</span>)
//               </p>
//               <p className="text-xs text-emerald-700">
//                 Status: {createdCategory.status} • Order:{" "}
//                 {createdCategory.sortOrder}
//               </p>
//             </div>
//           </div>

//           <Link
//             href="/categories"
//             className="inline-flex shrink-0 items-center justify-center rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
//           >
//             View All Categories
//           </Link>
//         </div>
//       )}

//       {/* Updated Banner */}
//       {updatedCategory && isEditMode && (
//         <div
//           role="status"
//           className="flex flex-col gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/90 p-4 text-sm text-emerald-900 sm:flex-row sm:items-center sm:justify-between"
//         >
//           <div className="flex items-start gap-2.5">
//             <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
//               <LuCheck className="h-3.5 w-3.5" />
//             </span>
//             <div>
//               <p className="font-semibold">
//                 Updated &ldquo;{updatedCategory.name}&rdquo; (
//                 <span className="font-mono text-xs">{updatedCategory.slug}</span>)
//               </p>
//               <p className="text-xs text-emerald-700">
//                 Status: {updatedCategory.status} • Order:{" "}
//                 {updatedCategory.sortOrder}
//               </p>
//             </div>
//           </div>

//           <Link
//             href="/categories"
//             className="inline-flex shrink-0 items-center justify-center rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
//           >
//             Back to All Categories
//           </Link>
//         </div>
//       )}

//       {/* Error Alert */}
//       {submitError && (
//         <div
//           role="alert"
//           className="flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50/90 p-4 text-sm font-medium text-rose-800"
//         >
//           <LuCircleAlert className="h-4 w-4 shrink-0 text-rose-600" />
//           <span>{submitError}</span>
//         </div>
//       )}

//       <form onSubmit={handleSubmit} noValidate className="space-y-5">
//         <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
//           {/* Left 2 Columns */}
//           <div className="space-y-5 xl:col-span-2">
//             <section className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-2xs space-y-4">
//               <div className="border-b border-slate-100 pb-3">
//                 <h2 className="text-base font-bold text-slate-900">
//                   Category Information
//                 </h2>
//                 <p className="text-xs text-slate-500">
//                   Name and slug are required; description is optional.
//                 </p>
//               </div>

//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                 <div>
//                   <label
//                     htmlFor="cat-name"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Category Name <span className="text-rose-600">*</span>
//                   </label>
//                   <input
//                     id="cat-name"
//                     type="text"
//                     value={form.name}
//                     onChange={handleNameChange}
//                     placeholder="e.g., Organic Groceries"
//                     className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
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
//                     htmlFor="cat-slug"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Slug <span className="text-rose-600">*</span>
//                   </label>
//                   <input
//                     id="cat-slug"
//                     type="text"
//                     value={form.slug}
//                     onChange={handleSlugChange}
//                     placeholder="e.g., organic-groceries"
//                     className={`h-10 w-full rounded-xl border px-3.5 font-mono text-xs sm:text-sm text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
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
//                     htmlFor="cat-status"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Status
//                   </label>
//                   <select
//                     id="cat-status"
//                     value={form.status}
//                     onChange={(e) => setFormField("status", e.target.value)}
//                     className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3 text-sm font-medium text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
//                   >
//                     <option value="Active">Active</option>
//                     <option value="Inactive">Inactive</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="cat-order"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Sort Order
//                   </label>
//                   <input
//                     id="cat-order"
//                     type="number"
//                     min="0"
//                     step="1"
//                     value={form.sortOrder}
//                     onChange={(e) => setFormField("sortOrder", e.target.value)}
//                     placeholder="1"
//                     className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 tabular-nums focus:bg-white focus:outline-none focus:ring-2 ${
//                       errors.sortOrder
//                         ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
//                         : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
//                     }`}
//                   />
//                   {errors.sortOrder && (
//                     <p className="mt-1 text-xs font-medium text-rose-600">
//                       {errors.sortOrder}
//                     </p>
//                   )}
//                 </div>
//               </div>

//               <div>
//                 <label
//                   htmlFor="cat-desc"
//                   className="mb-1.5 block text-xs font-semibold text-slate-700"
//                 >
//                   Description (Optional)
//                 </label>
//                 <textarea
//                   id="cat-desc"
//                   rows={3}
//                   value={form.description}
//                   onChange={(e) => setFormField("description", e.target.value)}
//                   placeholder="Short description for this category..."
//                   className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
//                 />
//               </div>

//               <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5">
//                 <div>
//                   <span className="block text-xs font-semibold text-slate-800">
//                     Featured Category
//                   </span>
//                   <span className="block text-[11px] text-slate-500">
//                     Show this category in featured highlights
//                   </span>
//                 </div>
//                 <input
//                   type="checkbox"
//                   checked={form.isFeatured}
//                   onChange={(e) => setFormField("isFeatured", e.target.checked)}
//                   className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600/30"
//                 />
//               </label>
//             </section>
//           </div>

//           {/* Right Column: Image */}
//           <div className="space-y-5">
//             <section className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-2xs space-y-3.5">
//               <div className="border-b border-slate-100 pb-3">
//                 <h2 className="text-base font-bold text-slate-900">
//                   Category Image (Optional)
//                 </h2>
//                 <p className="text-xs text-slate-500">
//                   Enter a path/URL or upload an image file.
//                 </p>
//               </div>

//               <div>
//                 <label
//                   htmlFor="cat-image"
//                   className="mb-1.5 block text-xs font-semibold text-slate-700"
//                 >
//                   Image Path or URL
//                 </label>
//                 <input
//                   id="cat-image"
//                   type="text"
//                   value={form.image}
//                   onChange={(e) => setFormField("image", e.target.value)}
//                   placeholder="/categories/fruits.jpg or https://..."
//                   className={`h-10 w-full rounded-xl border px-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
//                     errors.image
//                       ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
//                       : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
//                   }`}
//                 />
//                 {errors.image && (
//                   <p className="mt-1 text-xs font-medium text-rose-600">
//                     {errors.image}
//                   </p>
//                 )}
//               </div>

//               <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-500 hover:bg-emerald-50/40">
//                 <LuImagePlus className="h-4 w-4 text-emerald-600" />
//                 <span>Upload Image File</span>
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={handleFileChange}
//                   className="hidden"
//                 />
//               </label>

//               <div className="flex h-40 w-full items-center justify-center overflow-hidden rounded-xl border border-dashed border-slate-200 bg-slate-50">
//                 {form.image && !errors.image ? (
//                   <img
//                     src={form.image}
//                     alt={form.name || "Category preview"}
//                     className="h-full w-full object-cover"
//                   />
//                 ) : (
//                   <div className="flex flex-col items-center gap-1.5 px-4 text-center">
//                     <LuFolderPlus className="h-6 w-6 text-slate-400" />
//                     <span className="text-xs text-slate-500">
//                       Category image preview
//                     </span>
//                   </div>
//                 )}
//               </div>
//             </section>
//           </div>
//         </div>

//         {/* Submit Bar */}
//         <div className="flex flex-col-reverse gap-2.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs sm:flex-row sm:items-center sm:justify-between">
//           <p className="text-xs text-slate-500">
//             {isEditMode
//               ? hasChanges
//                 ? "Unsaved changes detected."
//                 : "No changes made yet — Save button is disabled."
//               : "Fill required fields to save category."}
//           </p>

//           <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center">
//             <Link
//               href="/categories"
//               className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-4 text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
//             >
//               Cancel
//             </Link>

//             <button
//               type="submit"
//               disabled={isSaveDisabled}
//               className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-xs sm:text-sm font-semibold text-white shadow-2xs transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
//             >
//               <LuSave className="h-4 w-4" />
//               <span>
//                 {isSubmitting
//                   ? isEditMode
//                     ? "Updating..."
//                     : "Saving..."
//                   : isEditMode
//                   ? "Save Changes"
//                   : "Save Category"}
//               </span>
//             </button>
//           </div>
//         </div>
//       </form>
//     </div>
//   );
// }












































"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  LuArrowLeft,
  LuCheck,
  LuCircleAlert,
  LuFolderPlus,
  LuImagePlus,
  LuRotateCcw,
  LuSave,
} from "react-icons/lu";
import { useCategoryCatalogStore } from "@/store/zustand/useCategoryCatalogStore";
import { generateSlug } from "@/features/dashboard/aip/categoryHelpers";
import {
  createCategoryRecord,
  updateCategoryRecord,
} from "@/features/dashboard/aip/categoryService";

export default function AddCategoryForm({
  mode = "create",
  initialCategory = null,
  className = "",
}) {
  const storeMode = useCategoryCatalogStore((s) => s.mode);
  const editingCategoryId = useCategoryCatalogStore((s) => s.editingCategoryId);
  const form = useCategoryCatalogStore((s) => s.form);
  const hasChanges = useCategoryCatalogStore((s) => s.hasChanges);
  const errors = useCategoryCatalogStore((s) => s.errors);
  const isSubmitting = useCategoryCatalogStore((s) => s.isSubmitting);
  const submitError = useCategoryCatalogStore((s) => s.submitError);
  const createdCategory = useCategoryCatalogStore((s) => s.createdCategory);
  const updatedCategory = useCategoryCatalogStore((s) => s.updatedCategory);

  const initCreateMode = useCategoryCatalogStore((s) => s.initCreateMode);
  const initEditMode = useCategoryCatalogStore((s) => s.initEditMode);
  const setFormField = useCategoryCatalogStore((s) => s.setFormField);
  const patchForm = useCategoryCatalogStore((s) => s.patchForm);
  const markSavedSnapshot = useCategoryCatalogStore((s) => s.markSavedSnapshot);
  const upsertCategoryLocal = useCategoryCatalogStore(
    (s) => s.upsertCategoryLocal
  );
  const setErrors = useCategoryCatalogStore((s) => s.setErrors);
  const setIsSubmitting = useCategoryCatalogStore((s) => s.setIsSubmitting);
  const setSubmitError = useCategoryCatalogStore((s) => s.setSubmitError);
  const setCreatedCategory = useCategoryCatalogStore((s) => s.setCreatedCategory);
  const setUpdatedCategory = useCategoryCatalogStore((s) => s.setUpdatedCategory);
  const resetCategoryForm = useCategoryCatalogStore((s) => s.resetCategoryForm);

  // ✅ ইমেজ লোড ফেইল করলে সেটি ট্র্যাক করার জন্য লোকাল স্টেট
  const [imagePreviewError, setImagePreviewError] = useState(false);

  const isEditMode = mode === "edit";

  useEffect(() => {
    if (isEditMode && initialCategory) {
      initEditMode(initialCategory);
    } else if (!isEditMode) {
      initCreateMode();
    }
  }, [isEditMode, initialCategory?.id, initEditMode, initCreateMode]);

  // ✅ form.image বদলালে প্রিভিউ এরর রিসেট
  useEffect(() => {
    setImagePreviewError(false);
  }, [form.image]);

  if (isEditMode && !initialCategory) {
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

  const handleNameChange = (e) => {
    const nextName = e.target.value;
    if (!form.slugManual) {
      patchForm({
        name: nextName,
        slug: generateSlug(nextName),
      });
    } else {
      setFormField("name", nextName);
    }
  };

  const handleSlugChange = (e) => {
    patchForm({
      slug: generateSlug(e.target.value),
      slugManual: true,
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setFormField("image", reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (isEditMode && !hasChanges) return;

    setIsSubmitting(true);
    setSubmitError("");
    setCreatedCategory(null);
    setUpdatedCategory(null);

    try {
      if (isEditMode) {
        const targetId = editingCategoryId ?? initialCategory.id;
        const result = await updateCategoryRecord(targetId, {
          ...form,
          productCount: initialCategory.productCount ?? 0,
        });

        if (!result.ok) {
          setErrors(result.errors || {});
          setSubmitError(result.message || "Please fix the highlighted fields.");
          return;
        }

        const mergedCategory = {
          ...result.category,
          productCount: initialCategory.productCount ?? 0,
        };
        upsertCategoryLocal(mergedCategory);
        markSavedSnapshot();
        setUpdatedCategory(mergedCategory);
      } else {
        const result = await createCategoryRecord(form);

        if (!result.ok) {
          setErrors(result.errors || {});
          setSubmitError(result.message || "Please check the form fields.");
          return;
        }

        upsertCategoryLocal(result.category);
        resetCategoryForm();
        setCreatedCategory(result.category);
      }
    } catch {
      setSubmitError(
        isEditMode
          ? "Failed to update category. Please try again."
          : "Failed to create category. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const isSaveDisabled = isSubmitting || (isEditMode && !hasChanges);

  // ✅ প্রিভিউ দেখানোর শর্ত: image থাকলে এবং imagePreviewError false হলে
  const canShowPreview = Boolean(form.image) && !imagePreviewError;

  return (
    <div className={`space-y-5 ${className}`}>
      {/* Header */}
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
            {isEditMode ? "Edit Category" : "Add Category"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            {isEditMode
              ? `Editing "${initialCategory.name}" — make changes to enable Save.`
              : "Create a new product category with slug, status, display order, and image."}
          </p>
        </div>

        <button
          type="button"
          onClick={resetCategoryForm}
          disabled={isSubmitting || (isEditMode && !hasChanges)}
          className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <LuRotateCcw className="h-4 w-4" />
          <span>{isEditMode ? "Revert Changes" : "Reset"}</span>
        </button>
      </div>

      {/* Created Banner */}
      {createdCategory && storeMode === "create" && (
        <div
          role="status"
          className="flex flex-col gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/90 p-4 text-sm text-emerald-900 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
              <LuCheck className="h-3.5 w-3.5" />
            </span>
            <div>
              <p className="font-semibold">
                Created &ldquo;{createdCategory.name}&rdquo; (
                <span className="font-mono text-xs">{createdCategory.slug}</span>)
              </p>
              <p className="text-xs text-emerald-700">
                Status: {createdCategory.status} • Order:{" "}
                {createdCategory.sortOrder}
              </p>
            </div>
          </div>

          <Link
            href="/categories"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
          >
            View All Categories
          </Link>
        </div>
      )}

      {/* Updated Banner */}
      {updatedCategory && isEditMode && (
        <div
          role="status"
          className="flex flex-col gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/90 p-4 text-sm text-emerald-900 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
              <LuCheck className="h-3.5 w-3.5" />
            </span>
            <div>
              <p className="font-semibold">
                Updated &ldquo;{updatedCategory.name}&rdquo; (
                <span className="font-mono text-xs">{updatedCategory.slug}</span>)
              </p>
              <p className="text-xs text-emerald-700">
                Status: {updatedCategory.status} • Order:{" "}
                {updatedCategory.sortOrder}
              </p>
            </div>
          </div>

          <Link
            href="/categories"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
          >
            Back to All Categories
          </Link>
        </div>
      )}

      {/* Error Alert */}
      {submitError && (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50/90 p-4 text-sm font-medium text-rose-800"
        >
          <LuCircleAlert className="h-4 w-4 shrink-0 text-rose-600" />
          <span>{submitError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          {/* Left 2 Columns */}
          <div className="space-y-5 xl:col-span-2">
            <section className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-2xs space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-slate-900">
                  Category Information
                </h2>
                <p className="text-xs text-slate-500">
                  Name and slug are required; description is optional.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cat-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Category Name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="cat-name"
                    type="text"
                    value={form.name}
                    onChange={handleNameChange}
                    placeholder="e.g., Organic Groceries"
                    className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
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
                    htmlFor="cat-slug"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Slug <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="cat-slug"
                    type="text"
                    value={form.slug}
                    onChange={handleSlugChange}
                    placeholder="e.g., organic-groceries"
                    className={`h-10 w-full rounded-xl border px-3.5 font-mono text-xs sm:text-sm text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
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
                    htmlFor="cat-status"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Status
                  </label>
                  <select
                    id="cat-status"
                    value={form.status}
                    onChange={(e) => setFormField("status", e.target.value)}
                    className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3 text-sm font-medium text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="cat-order"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Sort Order
                  </label>
                  <input
                    id="cat-order"
                    type="number"
                    min="0"
                    step="1"
                    value={form.sortOrder}
                    onChange={(e) => setFormField("sortOrder", e.target.value)}
                    placeholder="1"
                    className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 tabular-nums focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.sortOrder
                        ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
                        : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
                    }`}
                  />
                  {errors.sortOrder && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.sortOrder}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="cat-desc"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Description (Optional)
                </label>
                <textarea
                  id="cat-desc"
                  rows={3}
                  value={form.description}
                  onChange={(e) => setFormField("description", e.target.value)}
                  placeholder="Short description for this category..."
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5">
                <div>
                  <span className="block text-xs font-semibold text-slate-800">
                    Featured Category
                  </span>
                  <span className="block text-[11px] text-slate-500">
                    Show this category in featured highlights
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) => setFormField("isFeatured", e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600/30"
                />
              </label>
            </section>
          </div>

          {/* Right Column: Image */}
          <div className="space-y-5">
            <section className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-2xs space-y-3.5">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-slate-900">
                  Category Image (Optional)
                </h2>
                <p className="text-xs text-slate-500">
                  Enter a path/URL or upload an image file.
                </p>
              </div>

              <div>
                <label
                  htmlFor="cat-image"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Image Path or URL
                </label>
                <input
                  id="cat-image"
                  type="text"
                  value={form.image}
                  onChange={(e) => setFormField("image", e.target.value)}
                  placeholder="/categories/fruits.jpg or https://..."
                  className={`h-10 w-full rounded-xl border px-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
                    errors.image
                      ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
                      : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
                  }`}
                />
                {errors.image && (
                  <p className="mt-1 text-xs font-medium text-rose-600">
                    {errors.image}
                  </p>
                )}
              </div>

              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-500 hover:bg-emerald-50/40">
                <LuImagePlus className="h-4 w-4 text-emerald-600" />
                <span>Upload Image File</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              {/* ✅ প্রিভিউ: image থাকলে এবং imagePreviewError না হলে ছবি দেখাবে */}
              <div className="flex h-40 w-full items-center justify-center overflow-hidden rounded-xl border border-dashed border-slate-200 bg-slate-50">
                {canShowPreview ? (
                  <img
                    src={form.image}
                    alt={form.name || "Category preview"}
                    className="h-full w-full object-cover"
                    onError={() => setImagePreviewError(true)}
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1.5 px-4 text-center">
                    <LuFolderPlus className="h-6 w-6 text-slate-400" />
                    <span className="text-xs text-slate-500">
                      {form.image
                        ? "Image could not be loaded. Check the URL."
                        : "Category image preview"}
                    </span>
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>

        {/* Submit Bar */}
        <div className="flex flex-col-reverse gap-2.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            {isEditMode
              ? hasChanges
                ? "Unsaved changes detected."
                : "No changes made yet — Save button is disabled."
              : "Fill required fields to save category."}
          </p>

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center">
            <Link
              href="/categories"
              className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-4 text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={isSaveDisabled}
              className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-xs sm:text-sm font-semibold text-white shadow-2xs transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <LuSave className="h-4 w-4" />
              <span>
                {isSubmitting
                  ? isEditMode
                    ? "Updating..."
                    : "Saving..."
                  : isEditMode
                  ? "Save Changes"
                  : "Save Category"}
              </span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}