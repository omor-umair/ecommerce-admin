// "use client";

// import React, { useState } from "react";
// import Link from "next/link";
// import {
//   LuArrowLeft,
//   LuCheck,
//   LuCircleAlert,
//   LuImagePlus,
//   LuPlus,
//   LuRotateCcw,
//   LuSave,
//   LuTrash2,
//   LuX,
// } from "react-icons/lu";
// import { useAddProductStore } from "@/store/zustand/useAddProductStore";
// // import { useAddProductStore } from "@/store/zustand/useAddProductStore";
// import { createProductFromForm } from "@/features/dashboard/aip/createProductService";

// const CATEGORY_OPTIONS = [
//   { value: "fruits-vegetables", label: "Fruits & Vegetables" },
//   { value: "dairy-eggs", label: "Dairy & Eggs" },
//   { value: "bakery-snacks", label: "Bakery & Snacks" },
//   { value: "beverages", label: "Beverages" },
//   { value: "meat-seafood", label: "Meat & Seafood" },
//   { value: "pantry-staples", label: "Pantry Staples" },
// ];

// function readFilesAsDataUrls(fileList) {
//   const files = Array.from(fileList || []).filter((f) =>
//     f.type.startsWith("image/")
//   );
//   if (files.length === 0) return Promise.resolve([]);

//   return Promise.all(
//     files.map(
//       (file) =>
//         new Promise((resolve) => {
//           const reader = new FileReader();
//           reader.onload = () => {
//             resolve(typeof reader.result === "string" ? reader.result : null);
//           };
//           reader.onerror = () => resolve(null);
//           reader.readAsDataURL(file);
//         })
//     )
//   ).then((results) => results.filter(Boolean));
// }

// export default function AddProductForm({ className = "" }) {
//   const form = useAddProductStore((s) => s.form);
//   const errors = useAddProductStore((s) => s.errors);
//   const isSubmitting = useAddProductStore((s) => s.isSubmitting);
//   const submitError = useAddProductStore((s) => s.submitError);
//   const createdProduct = useAddProductStore((s) => s.createdProduct);

//   const setField = useAddProductStore((s) => s.setField);
//   const addSize = useAddProductStore((s) => s.addSize);
//   const removeSize = useAddProductStore((s) => s.removeSize);
//   const addColor = useAddProductStore((s) => s.addColor);
//   const removeColor = useAddProductStore((s) => s.removeColor);
//   const addImages = useAddProductStore((s) => s.addImages);
//   const removeImage = useAddProductStore((s) => s.removeImage);
//   const setErrors = useAddProductStore((s) => s.setErrors);
//   const setIsSubmitting = useAddProductStore((s) => s.setIsSubmitting);
//   const setSubmitError = useAddProductStore((s) => s.setSubmitError);
//   const setCreatedProduct = useAddProductStore((s) => s.setCreatedProduct);
//   const resetForm = useAddProductStore((s) => s.resetForm);

//   const [sizeDraft, setSizeDraft] = useState("");
//   const [colorDraft, setColorDraft] = useState("");
//   const [imageUrlDraft, setImageUrlDraft] = useState("");

//   const handleCommitSize = () => {
//     if (!sizeDraft.trim()) return;
//     addSize(sizeDraft);
//     setSizeDraft("");
//   };

//   const handleCommitColor = () => {
//     if (!colorDraft.trim()) return;
//     addColor(colorDraft);
//     setColorDraft("");
//   };

//   const handleAddImageUrl = () => {
//     if (!imageUrlDraft.trim()) return;
//     addImages(imageUrlDraft);
//     setImageUrlDraft("");
//   };

//   const handleMultipleFilesChange = async (e) => {
//     const fileList = e.target.files;
//     if (!fileList || fileList.length === 0) return;
//     const dataUrls = await readFilesAsDataUrls(fileList);
//     if (dataUrls.length > 0) {
//       addImages(dataUrls);
//     }
//     e.target.value = "";
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (isSubmitting) return;

//     setIsSubmitting(true);
//     setSubmitError("");
//     setCreatedProduct(null);

//     try {
//       const result = await createProductFromForm(form);
//       if (!result.ok) {
//         setErrors(result.errors);
//         setSubmitError(result.message || "Please check the form fields.");
//         return;
//       }

//       setErrors({});
//       resetForm();
//       setCreatedProduct(result.product);
//       setSizeDraft("");
//       setColorDraft("");
//       setImageUrlDraft("");
//     } catch {
//       setSubmitError("Failed to save product. Please try again.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <div className={`space-y-5 ${className}`}>
//       {/* Header */}
//       <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//         <div>
//           <Link
//             href="/products"
//             className="mb-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-slate-900"
//           >
//             <LuArrowLeft className="h-3.5 w-3.5" />
//             <span>Back to Products</span>
//           </Link>
//           <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
//             Add Product
//           </h1>
//           <p className="text-xs sm:text-sm text-slate-500">
//             Only title, brand, category, price, and stock are required. Variants,
//             old price, and description are optional.
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={() => {
//             resetForm();
//             setSizeDraft("");
//             setColorDraft("");
//             setImageUrlDraft("");
//           }}
//           disabled={isSubmitting}
//           className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
//         >
//           <LuRotateCcw className="h-4 w-4" />
//           <span>Reset</span>
//         </button>
//       </div>

//       {/* Created Confirmation */}
//       {createdProduct && (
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
//                 Saved &ldquo;{createdProduct.title}&rdquo; (ID: {createdProduct.id})
//               </p>
//               <p className="text-xs text-emerald-700 tabular-nums">
//                 Price: ${Number(createdProduct.price).toFixed(2)} • Stock:{" "}
//                 {createdProduct.stock} • Sizes: {createdProduct.sizes.length} •
//                 Colors: {createdProduct.colors.length} • Images:{" "}
//                 {createdProduct.images.length}
//               </p>
//             </div>
//           </div>

//           <Link
//             href="/products"
//             className="inline-flex shrink-0 items-center justify-center rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
//           >
//             Go to Products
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
//             {/* Core Product Info */}
//             <section className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-2xs space-y-4">
//               <div className="border-b border-slate-100 pb-3">
//                 <h2 className="text-base font-bold text-slate-900">
//                   Product Details
//                 </h2>
//                 <p className="text-xs text-slate-500">
//                   Title, brand, category, unit, weight, and optional description.
//                 </p>
//               </div>

//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                 <div className="sm:col-span-2">
//                   <label
//                     htmlFor="prod-title"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Title <span className="text-rose-600">*</span>
//                   </label>
//                   <input
//                     id="prod-title"
//                     type="text"
//                     value={form.title}
//                     onChange={(e) => setField("title", e.target.value)}
//                     placeholder="e.g., Organic Hass Avocados Bag - 20 Count"
//                     className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
//                       errors.title
//                         ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
//                         : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
//                     }`}
//                   />
//                   {errors.title && (
//                     <p className="mt-1 text-xs font-medium text-rose-600">
//                       {errors.title}
//                     </p>
//                   )}
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="prod-brand"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Brand <span className="text-rose-600">*</span>
//                   </label>
//                   <input
//                     id="prod-brand"
//                     type="text"
//                     value={form.brand}
//                     onChange={(e) => setField("brand", e.target.value)}
//                     placeholder="e.g., OrganicValley"
//                     className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
//                       errors.brand
//                         ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
//                         : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
//                     }`}
//                   />
//                   {errors.brand && (
//                     <p className="mt-1 text-xs font-medium text-rose-600">
//                       {errors.brand}
//                     </p>
//                   )}
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="prod-category"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Category <span className="text-rose-600">*</span>
//                   </label>
//                   <select
//                     id="prod-category"
//                     value={form.category}
//                     onChange={(e) => setField("category", e.target.value)}
//                     className={`h-10 w-full rounded-xl border px-3 text-sm font-medium text-slate-800 focus:bg-white focus:outline-none focus:ring-2 ${
//                       errors.category
//                         ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
//                         : "border-slate-300 bg-slate-50/70 focus:border-emerald-600 focus:ring-emerald-600/20"
//                     }`}
//                   >
//                     {CATEGORY_OPTIONS.map((cat) => (
//                       <option key={cat.value} value={cat.value}>
//                         {cat.label} ({cat.value})
//                       </option>
//                     ))}
//                   </select>
//                   {errors.category && (
//                     <p className="mt-1 text-xs font-medium text-rose-600">
//                       {errors.category}
//                     </p>
//                   )}
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="prod-unit"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Unit (Optional)
//                   </label>
//                   <input
//                     id="prod-unit"
//                     type="text"
//                     value={form.unit}
//                     onChange={(e) => setField("unit", e.target.value)}
//                     placeholder="e.g., 20 Count Bag"
//                     className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="prod-weight"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Weight (Optional)
//                   </label>
//                   <input
//                     id="prod-weight"
//                     type="text"
//                     value={form.weight}
//                     onChange={(e) => setField("weight", e.target.value)}
//                     placeholder="e.g., 2.4 kg"
//                     className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label
//                   htmlFor="prod-description"
//                   className="mb-1.5 block text-xs font-semibold text-slate-700"
//                 >
//                   Description (Optional)
//                 </label>
//                 <textarea
//                   id="prod-description"
//                   rows={3}
//                   value={form.description}
//                   onChange={(e) => setField("description", e.target.value)}
//                   placeholder="Optional product summary or notes..."
//                   className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
//                 />
//               </div>
//             </section>

//             {/* Pricing, Stock & Ratings */}
//             <section className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-2xs space-y-4">
//               <div className="border-b border-slate-100 pb-3">
//                 <h2 className="text-base font-bold text-slate-900">
//                   Pricing, Stock & Ratings
//                 </h2>
//                 <p className="text-xs text-slate-500">
//                   Old price and discount are optional.
//                 </p>
//               </div>

//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//                 <div>
//                   <label
//                     htmlFor="prod-price"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Price <span className="text-rose-600">*</span>
//                   </label>
//                   <input
//                     id="prod-price"
//                     type="number"
//                     min="0"
//                     step="0.01"
//                     value={form.price}
//                     onChange={(e) => setField("price", e.target.value)}
//                     placeholder="49.99"
//                     className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
//                       errors.price
//                         ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
//                         : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
//                     }`}
//                   />
//                   {errors.price && (
//                     <p className="mt-1 text-xs font-medium text-rose-600">
//                       {errors.price}
//                     </p>
//                   )}
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="prod-old-price"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Old Price (Optional)
//                   </label>
//                   <input
//                     id="prod-old-price"
//                     type="number"
//                     min="0"
//                     step="0.01"
//                     value={form.oldPrice}
//                     onChange={(e) => setField("oldPrice", e.target.value)}
//                     placeholder="Optional"
//                     className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
//                       errors.oldPrice
//                         ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
//                         : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
//                     }`}
//                   />
//                   {errors.oldPrice && (
//                     <p className="mt-1 text-xs font-medium text-rose-600">
//                       {errors.oldPrice}
//                     </p>
//                   )}
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="prod-discount"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Discount % (Optional)
//                   </label>
//                   <input
//                     id="prod-discount"
//                     type="number"
//                     min="0"
//                     max="100"
//                     step="1"
//                     value={form.discount}
//                     onChange={(e) => setField("discount", e.target.value)}
//                     placeholder="0"
//                     className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
//                       errors.discount
//                         ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
//                         : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
//                     }`}
//                   />
//                   {errors.discount && (
//                     <p className="mt-1 text-xs font-medium text-rose-600">
//                       {errors.discount}
//                     </p>
//                   )}
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="prod-stock"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Stock <span className="text-rose-600">*</span>
//                   </label>
//                   <input
//                     id="prod-stock"
//                     type="number"
//                     min="0"
//                     step="1"
//                     value={form.stock}
//                     onChange={(e) => setField("stock", e.target.value)}
//                     placeholder="5"
//                     className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
//                       errors.stock
//                         ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
//                         : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
//                     }`}
//                   />
//                   {errors.stock && (
//                     <p className="mt-1 text-xs font-medium text-rose-600">
//                       {errors.stock}
//                     </p>
//                   )}
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="prod-rating"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Rating (0–5)
//                   </label>
//                   <input
//                     id="prod-rating"
//                     type="number"
//                     min="0"
//                     max="5"
//                     step="0.1"
//                     value={form.rating}
//                     onChange={(e) => setField("rating", e.target.value)}
//                     placeholder="0"
//                     className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
//                       errors.rating
//                         ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
//                         : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
//                     }`}
//                   />
//                   {errors.rating && (
//                     <p className="mt-1 text-xs font-medium text-rose-600">
//                       {errors.rating}
//                     </p>
//                   )}
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="prod-reviews"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Review Count
//                   </label>
//                   <input
//                     id="prod-reviews"
//                     type="number"
//                     min="0"
//                     step="1"
//                     value={form.reviewCount}
//                     onChange={(e) => setField("reviewCount", e.target.value)}
//                     placeholder="0"
//                     className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
//                       errors.reviewCount
//                         ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
//                         : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
//                     }`}
//                   />
//                   {errors.reviewCount && (
//                     <p className="mt-1 text-xs font-medium text-rose-600">
//                       {errors.reviewCount}
//                     </p>
//                   )}
//                 </div>
//               </div>
//             </section>

//             {/* Optional Multiple Sizes & Multiple Colors */}
//             <section className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-2xs space-y-4">
//               <div className="border-b border-slate-100 pb-3">
//                 <h2 className="text-base font-bold text-slate-900">
//                   Sizes & Colors (Optional)
//                 </h2>
//                 <p className="text-xs text-slate-500">
//                   Add multiple sizes or colors one by one or separated by comma,
//                   then press Enter or Add. Leave empty if not needed.
//                 </p>
//               </div>

//               <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
//                 {/* Multiple Sizes */}
//                 <div className="space-y-2.5">
//                   <label
//                     htmlFor="prod-size-input"
//                     className="block text-xs font-semibold text-slate-700"
//                   >
//                     Sizes (Optional)
//                   </label>
//                   <div className="flex gap-2">
//                     <input
//                       id="prod-size-input"
//                       type="text"
//                       value={sizeDraft}
//                       onChange={(e) => setSizeDraft(e.target.value)}
//                       onKeyDown={(e) => {
//                         if (e.key === "Enter" || e.key === ",") {
//                           e.preventDefault();
//                           handleCommitSize();
//                         }
//                       }}
//                       placeholder="e.g., S, M, L or 500ml"
//                       className="h-10 min-w-0 flex-1 rounded-xl border border-slate-300 bg-slate-50/50 px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
//                     />
//                     <button
//                       type="button"
//                       onClick={handleCommitSize}
//                       className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 px-3 text-xs font-semibold text-slate-800 transition hover:bg-slate-200"
//                     >
//                       <LuPlus className="h-3.5 w-3.5" />
//                       <span>Add</span>
//                     </button>
//                   </div>

//                   {form.sizes.length > 0 ? (
//                     <div className="flex flex-wrap gap-1.5">
//                       {form.sizes.map((sz) => (
//                         <span
//                           key={sz}
//                           className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800"
//                         >
//                           <span>{sz}</span>
//                           <button
//                             type="button"
//                             onClick={() => removeSize(sz)}
//                             aria-label={`Remove size ${sz}`}
//                             className="cursor-pointer rounded text-emerald-700 hover:text-rose-600"
//                           >
//                             <LuX className="h-3.5 w-3.5" />
//                           </button>
//                         </span>
//                       ))}
//                     </div>
//                   ) : (
//                     <p className="text-[11px] text-slate-400">
//                       No sizes added (saved as [ ]).
//                     </p>
//                   )}
//                 </div>

//                 {/* Multiple Colors */}
//                 <div className="space-y-2.5">
//                   <label
//                     htmlFor="prod-color-input"
//                     className="block text-xs font-semibold text-slate-700"
//                   >
//                     Colors (Optional)
//                   </label>
//                   <div className="flex gap-2">
//                     <input
//                       id="prod-color-input"
//                       type="text"
//                       value={colorDraft}
//                       onChange={(e) => setColorDraft(e.target.value)}
//                       onKeyDown={(e) => {
//                         if (e.key === "Enter" || e.key === ",") {
//                           e.preventDefault();
//                           handleCommitColor();
//                         }
//                       }}
//                       placeholder="e.g., Green, Red, Black"
//                       className="h-10 min-w-0 flex-1 rounded-xl border border-slate-300 bg-slate-50/50 px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
//                     />
//                     <button
//                       type="button"
//                       onClick={handleCommitColor}
//                       className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 px-3 text-xs font-semibold text-slate-800 transition hover:bg-slate-200"
//                     >
//                       <LuPlus className="h-3.5 w-3.5" />
//                       <span>Add</span>
//                     </button>
//                   </div>

//                   {form.colors.length > 0 ? (
//                     <div className="flex flex-wrap gap-1.5">
//                       {form.colors.map((col) => (
//                         <span
//                           key={col}
//                           className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-800"
//                         >
//                           <span>{col}</span>
//                           <button
//                             type="button"
//                             onClick={() => removeColor(col)}
//                             aria-label={`Remove color ${col}`}
//                             className="cursor-pointer rounded text-slate-600 hover:text-rose-600"
//                           >
//                             <LuX className="h-3.5 w-3.5" />
//                           </button>
//                         </span>
//                       ))}
//                     </div>
//                   ) : (
//                     <p className="text-[11px] text-slate-400">
//                       No colors added (saved as [ ]).
//                     </p>
//                   )}
//                 </div>
//               </div>
//             </section>
//           </div>

//           {/* Right Column: Flags & Multiple Images */}
//           <div className="space-y-5">
//             <section className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-2xs space-y-3">
//               <div className="border-b border-slate-100 pb-3">
//                 <h2 className="text-base font-bold text-slate-900">
//                   Storefront Badges
//                 </h2>
//                 <p className="text-xs text-slate-500">
//                   Toggle promotion and shipping flags.
//                 </p>
//               </div>

//               <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5">
//                 <span className="text-xs font-semibold text-slate-800">
//                   On Sale
//                 </span>
//                 <input
//                   type="checkbox"
//                   checked={form.onSale}
//                   onChange={(e) => setField("onSale", e.target.checked)}
//                   className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600/30"
//                 />
//               </label>

//               <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5">
//                 <span className="text-xs font-semibold text-slate-800">
//                   Free Shipping
//                 </span>
//                 <input
//                   type="checkbox"
//                   checked={form.freeShipping}
//                   onChange={(e) => setField("freeShipping", e.target.checked)}
//                   className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600/30"
//                 />
//               </label>

//               <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5">
//                 <span className="text-xs font-semibold text-slate-800">
//                   Popular Item
//                 </span>
//                 <input
//                   type="checkbox"
//                   checked={form.isPopular}
//                   onChange={(e) => setField("isPopular", e.target.checked)}
//                   className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600/30"
//                 />
//               </label>
//             </section>

//             {/* Multiple Images Upload & URL */}
//             <section className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-2xs space-y-4">
//               <div className="border-b border-slate-100 pb-3">
//                 <h2 className="text-base font-bold text-slate-900">
//                   Product Images ({form.images.length})
//                 </h2>
//                 <p className="text-xs text-slate-500">
//                   Upload multiple image files at once or add image paths/URLs.
//                 </p>
//               </div>

//               <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-emerald-400 bg-emerald-50/50 px-3.5 py-3 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-50">
//                 <LuImagePlus className="h-4 w-4 text-emerald-600" />
//                 <span>Upload Multiple Images</span>
//                 <input
//                   type="file"
//                   accept="image/*"
//                   multiple
//                   onChange={handleMultipleFilesChange}
//                   className="hidden"
//                 />
//               </label>

//               <div className="flex gap-2">
//                 <input
//                   type="text"
//                   value={imageUrlDraft}
//                   onChange={(e) => setImageUrlDraft(e.target.value)}
//                   onKeyDown={(e) => {
//                     if (e.key === "Enter") {
//                       e.preventDefault();
//                       handleAddImageUrl();
//                     }
//                   }}
//                   placeholder="/products/item.jpg or https://..."
//                   className="h-10 min-w-0 flex-1 rounded-xl border border-slate-300 bg-slate-50/50 px-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
//                 />
//                 <button
//                   type="button"
//                   onClick={handleAddImageUrl}
//                   className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1 rounded-xl bg-slate-900 px-3 text-xs font-semibold text-white transition hover:bg-slate-800"
//                 >
//                   <LuPlus className="h-4 w-4" />
//                   <span>Add</span>
//                 </button>
//               </div>

//               {errors.images && (
//                 <p className="text-xs font-medium text-rose-600">
//                   {errors.images}
//                 </p>
//               )}

//               {form.images.length > 0 ? (
//                 <div className="grid grid-cols-2 gap-2.5">
//                   {form.images.map((img, idx) => (
//                     <div
//                       key={img.id}
//                       className="group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
//                     >
//                       <img
//                         src={img.url}
//                         alt={`Product image ${idx + 1}`}
//                         className="h-24 w-full object-cover"
//                       />
//                       <button
//                         type="button"
//                         onClick={() => removeImage(img.id)}
//                         aria-label={`Remove image ${idx + 1}`}
//                         className="absolute right-1.5 top-1.5 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-white/95 text-rose-600 shadow-2xs transition hover:bg-rose-600 hover:text-white"
//                       >
//                         <LuTrash2 className="h-3.5 w-3.5" />
//                       </button>
//                       <p className="truncate px-2 py-1 text-[10px] text-slate-500">
//                         {img.url.startsWith("data:")
//                           ? `Uploaded file #${idx + 1}`
//                           : img.url}
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//               ) : (
//                 <p className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-center text-xs text-slate-500">
//                   No images added yet.
//                 </p>
//               )}
//             </section>
//           </div>
//         </div>

//         {/* Bottom Action Bar */}
//         <div className="flex flex-col-reverse gap-2.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs sm:flex-row sm:items-center sm:justify-end">
//           <Link
//             href="/products"
//             className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-4 text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
//           >
//             Cancel
//           </Link>

//           <button
//             type="submit"
//             disabled={isSubmitting}
//             className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-xs sm:text-sm font-semibold text-white shadow-2xs transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             <LuSave className="h-4 w-4" />
//             <span>{isSubmitting ? "Saving..." : "Save Product"}</span>
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }





























































"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  LuArrowLeft,
  LuCheck,
  LuCircleAlert,
  LuImagePlus,
  LuPlus,
  LuRotateCcw,
  LuSave,
  LuTrash2,
  LuX,
} from "react-icons/lu";
import { useAddProductStore } from "@/store/zustand/useAddProductStore";
import {
  createProductFromForm,
  updateProductFromForm,
} from "@/features/dashboard/aip/createProductService";

function readFilesAsDataUrls(fileList) {
  const files = Array.from(fileList || []).filter((f) =>
    f.type.startsWith("image/")
  );
  if (files.length === 0) return Promise.resolve([]);

  return Promise.all(
    files.map(
      (file) =>
        new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => {
            resolve(typeof reader.result === "string" ? reader.result : null);
          };
          reader.onerror = () => resolve(null);
          reader.readAsDataURL(file);
        })
    )
  ).then((results) => results.filter(Boolean));
}

export default function AddProductForm({
  mode = "create",
  initialProduct = null,
  categoryOptions = [],
  className = "",
}) {
  const form = useAddProductStore((s) => s.form);
  const errors = useAddProductStore((s) => s.errors);
  const isSubmitting = useAddProductStore((s) => s.isSubmitting);
  const submitError = useAddProductStore((s) => s.submitError);
  const createdProduct = useAddProductStore((s) => s.createdProduct);

  const setField = useAddProductStore((s) => s.setField);
  const addSize = useAddProductStore((s) => s.addSize);
  const removeSize = useAddProductStore((s) => s.removeSize);
  const addColor = useAddProductStore((s) => s.addColor);
  const removeColor = useAddProductStore((s) => s.removeColor);
  const addImages = useAddProductStore((s) => s.addImages);
  const removeImage = useAddProductStore((s) => s.removeImage);
  const setErrors = useAddProductStore((s) => s.setErrors);
  const setIsSubmitting = useAddProductStore((s) => s.setIsSubmitting);
  const setSubmitError = useAddProductStore((s) => s.setSubmitError);
  const setCreatedProduct = useAddProductStore((s) => s.setCreatedProduct);
  const resetForm = useAddProductStore((s) => s.resetForm);

  const [sizeDraft, setSizeDraft] = useState("");
  const [colorDraft, setColorDraft] = useState("");
  const [imageUrlDraft, setImageUrlDraft] = useState("");

  const isEditMode = mode === "edit";

  // ✅ ক্যাটাগরি অপশন ডেটাবেস থেকে আসবে (প্রপ্স), না থাকলে ফাঁকা
  const safeCategoryOptions =
    Array.isArray(categoryOptions) && categoryOptions.length > 0
      ? categoryOptions
      : [{ value: "", label: "No categories available" }];

  // ✅ Edit মোডে initialProduct থেকে ফর্ম প্রি-ফিল
  useEffect(() => {
    if (isEditMode && initialProduct) {
      resetForm(); // আগের ফর্ম ক্লিয়ার

      const p = initialProduct;
      setField("title", p.title || p.name || "");
      setField("brand", p.brand || "");
      setField(
        "category",
        p.category || safeCategoryOptions[0]?.value || "fruits-vegetables"
      );
      setField("unit", p.unit || "");
      setField("weight", p.weight || "");
      setField("price", p.price != null ? String(p.price) : "");
      setField(
        "oldPrice",
        p.oldPrice != null ? String(p.oldPrice) : p.compareAtPrice != null ? String(p.compareAtPrice) : ""
      );
      setField(
        "discount",
        String(p.discount ?? p.discountPercent ?? 0)
      );
      setField("rating", String(p.rating ?? 0));
      setField("reviewCount", String(p.reviewCount ?? 0));
      setField("stock", p.stock != null ? String(p.stock) : "");
      setField("onSale", Boolean(p.onSale));
      setField("freeShipping", Boolean(p.freeShipping));
      setField("isPopular", Boolean(p.isPopular));
      setField("description", p.description || "");

      // ✅ sizes
      if (Array.isArray(p.sizes)) {
        p.sizes.forEach((sz) => addSize(sz));
      }
      // ✅ colors
      if (Array.isArray(p.colors)) {
        p.colors.forEach((col) => addColor(col));
      }
      // ✅ images
      if (Array.isArray(p.images)) {
        const urls = p.images
          .map((img) => (typeof img === "string" ? img : img?.url))
          .filter(Boolean);
        if (urls.length > 0) addImages(urls);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEditMode, initialProduct?.id]);

  const handleCommitSize = () => {
    if (!sizeDraft.trim()) return;
    addSize(sizeDraft);
    setSizeDraft("");
  };

  const handleCommitColor = () => {
    if (!colorDraft.trim()) return;
    addColor(colorDraft);
    setColorDraft("");
  };

  const handleAddImageUrl = () => {
    if (!imageUrlDraft.trim()) return;
    addImages(imageUrlDraft);
    setImageUrlDraft("");
  };

  const handleMultipleFilesChange = async (e) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;
    const dataUrls = await readFilesAsDataUrls(fileList);
    if (dataUrls.length > 0) {
      addImages(dataUrls);
    }
    e.target.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError("");
    setCreatedProduct(null);

    try {
      // ✅ Edit মোডে update, Create মোডে create
      const result = isEditMode
        ? await updateProductFromForm(initialProduct.id, form)
        : await createProductFromForm(form);

      if (!result.ok) {
        setErrors(result.errors || {});
        setSubmitError(result.message || "Please check the form fields.");
        return;
      }

      setErrors({});
      setCreatedProduct(result.product);
      setSizeDraft("");
      setColorDraft("");
      setImageUrlDraft("");

      if (!isEditMode) {
        resetForm();
      }
    } catch (err) {
      console.error("Submit error:", err);
      setSubmitError("Failed to save product. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`space-y-5 ${className}`}>
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href="/products"
            className="mb-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-slate-900"
          >
            <LuArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Products</span>
          </Link>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            {isEditMode ? "Edit Product" : "Add Product"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            {isEditMode
              ? `Editing "${initialProduct?.title || initialProduct?.name || "Product"}"`
              : "Only title, brand, category, price, and stock are required. Variants, old price, and description are optional."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            resetForm();
            setSizeDraft("");
            setColorDraft("");
            setImageUrlDraft("");
          }}
          disabled={isSubmitting}
          className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
        >
          <LuRotateCcw className="h-4 w-4" />
          <span>Reset</span>
        </button>
      </div>

      {/* Created Confirmation */}
      {createdProduct && (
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
                {isEditMode ? "Updated" : "Saved"} &ldquo;
                {createdProduct.title || createdProduct.name}&rdquo; (ID:{" "}
                {createdProduct.id})
              </p>
              <p className="text-xs text-emerald-700 tabular-nums">
                Price: ${Number(createdProduct.price).toFixed(2)} • Stock:{" "}
                {createdProduct.stock} • Sizes:{" "}
                {createdProduct.sizes?.length || 0} • Colors:{" "}
                {createdProduct.colors?.length || 0} • Images:{" "}
                {createdProduct.images?.length || 0}
              </p>
            </div>
          </div>

          <Link
            href="/products"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
          >
            Go to Products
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
            {/* Core Product Info */}
            <section className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-2xs space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-slate-900">
                  Product Details
                </h2>
                <p className="text-xs text-slate-500">
                  Title, brand, category, unit, weight, and optional description.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="prod-title"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Title <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="prod-title"
                    type="text"
                    value={form.title}
                    onChange={(e) => setField("title", e.target.value)}
                    placeholder="e.g., Organic Hass Avocados Bag - 20 Count"
                    className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.title
                        ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
                        : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
                    }`}
                  />
                  {errors.title && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.title}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="prod-brand"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Brand <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="prod-brand"
                    type="text"
                    value={form.brand}
                    onChange={(e) => setField("brand", e.target.value)}
                    placeholder="e.g., OrganicValley"
                    className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.brand
                        ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
                        : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
                    }`}
                  />
                  {errors.brand && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.brand}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="prod-category"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Category <span className="text-rose-600">*</span>
                  </label>
                  <select
                    id="prod-category"
                    value={form.category}
                    onChange={(e) => setField("category", e.target.value)}
                    className={`h-10 w-full rounded-xl border px-3 text-sm font-medium text-slate-800 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.category
                        ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
                        : "border-slate-300 bg-slate-50/70 focus:border-emerald-600 focus:ring-emerald-600/20"
                    }`}
                  >
                    {safeCategoryOptions.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.category}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="prod-unit"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Unit (Optional)
                  </label>
                  <input
                    id="prod-unit"
                    type="text"
                    value={form.unit}
                    onChange={(e) => setField("unit", e.target.value)}
                    placeholder="e.g., 20 Count Bag"
                    className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="prod-weight"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Weight (Optional)
                  </label>
                  <input
                    id="prod-weight"
                    type="text"
                    value={form.weight}
                    onChange={(e) => setField("weight", e.target.value)}
                    placeholder="e.g., 2.4 kg"
                    className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="prod-description"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Description (Optional)
                </label>
                <textarea
                  id="prod-description"
                  rows={3}
                  value={form.description}
                  onChange={(e) => setField("description", e.target.value)}
                  placeholder="Optional product summary or notes..."
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>
            </section>

            {/* Pricing, Stock & Ratings */}
            <section className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-2xs space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-slate-900">
                  Pricing, Stock & Ratings
                </h2>
                <p className="text-xs text-slate-500">
                  Old price and discount are optional.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="prod-price"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Price <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="prod-price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.price}
                    onChange={(e) => setField("price", e.target.value)}
                    placeholder="49.99"
                    className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.price
                        ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
                        : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
                    }`}
                  />
                  {errors.price && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.price}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="prod-old-price"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Old Price (Optional)
                  </label>
                  <input
                    id="prod-old-price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.oldPrice}
                    onChange={(e) => setField("oldPrice", e.target.value)}
                    placeholder="Optional"
                    className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.oldPrice
                        ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
                        : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
                    }`}
                  />
                  {errors.oldPrice && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.oldPrice}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="prod-discount"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Discount % (Optional)
                  </label>
                  <input
                    id="prod-discount"
                    type="number"
                    min="0"
                    max="100"
                    step="1"
                    value={form.discount}
                    onChange={(e) => setField("discount", e.target.value)}
                    placeholder="0"
                    className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.discount
                        ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
                        : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
                    }`}
                  />
                  {errors.discount && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.discount}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="prod-stock"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Stock <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="prod-stock"
                    type="number"
                    min="0"
                    step="1"
                    value={form.stock}
                    onChange={(e) => setField("stock", e.target.value)}
                    placeholder="5"
                    className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.stock
                        ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
                        : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
                    }`}
                  />
                  {errors.stock && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.stock}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="prod-rating"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Rating (0–5)
                  </label>
                  <input
                    id="prod-rating"
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    value={form.rating}
                    onChange={(e) => setField("rating", e.target.value)}
                    placeholder="0"
                    className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.rating
                        ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
                        : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
                    }`}
                  />
                  {errors.rating && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.rating}
                    </p>
                  )}
                </div>

                {/* ✅ Review Count ফিল্ড বাদ (অটো-কাউন্ট হবে) */}
              </div>
            </section>

            {/* Optional Multiple Sizes & Multiple Colors */}
            <section className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-2xs space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-slate-900">
                  Sizes & Colors (Optional)
                </h2>
                <p className="text-xs text-slate-500">
                  Add multiple sizes or colors one by one or separated by comma,
                  then press Enter or Add. Leave empty if not needed.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Multiple Sizes */}
                <div className="space-y-2.5">
                  <label
                    htmlFor="prod-size-input"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Sizes (Optional)
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="prod-size-input"
                      type="text"
                      value={sizeDraft}
                      onChange={(e) => setSizeDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === ",") {
                          e.preventDefault();
                          handleCommitSize();
                        }
                      }}
                      placeholder="e.g., S, M, L or 500ml"
                      className="h-10 min-w-0 flex-1 rounded-xl border border-slate-300 bg-slate-50/50 px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                    />
                    <button
                      type="button"
                      onClick={handleCommitSize}
                      className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 px-3 text-xs font-semibold text-slate-800 transition hover:bg-slate-200"
                    >
                      <LuPlus className="h-3.5 w-3.5" />
                      <span>Add</span>
                    </button>
                  </div>

                  {form.sizes.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {form.sizes.map((sz) => (
                        <span
                          key={sz}
                          className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800"
                        >
                          <span>{sz}</span>
                          <button
                            type="button"
                            onClick={() => removeSize(sz)}
                            aria-label={`Remove size ${sz}`}
                            className="cursor-pointer rounded text-emerald-700 hover:text-rose-600"
                          >
                            <LuX className="h-3.5 w-3.5" />
                          </button>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[11px] text-slate-400">
                      No sizes added (saved as [ ]).
                    </p>
                  )}
                </div>

                {/* Multiple Colors */}
                <div className="space-y-2.5">
                  <label
                    htmlFor="prod-color-input"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Colors (Optional)
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="prod-color-input"
                      type="text"
                      value={colorDraft}
                      onChange={(e) => setColorDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === ",") {
                          e.preventDefault();
                          handleCommitColor();
                        }
                      }}
                      placeholder="e.g., Green, Red, Black"
                      className="h-10 min-w-0 flex-1 rounded-xl border border-slate-300 bg-slate-50/50 px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                    />
                    <button
                      type="button"
                      onClick={handleCommitColor}
                      className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 px-3 text-xs font-semibold text-slate-800 transition hover:bg-slate-200"
                    >
                      <LuPlus className="h-3.5 w-3.5" />
                      <span>Add</span>
                    </button>
                  </div>

                  {form.colors.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {form.colors.map((col) => (
                        <span
                          key={col}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-800"
                        >
                          <span>{col}</span>
                          <button
                            type="button"
                            onClick={() => removeColor(col)}
                            aria-label={`Remove color ${col}`}
                            className="cursor-pointer rounded text-slate-600 hover:text-rose-600"
                          >
                            <LuX className="h-3.5 w-3.5" />
                          </button>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[11px] text-slate-400">
                      No colors added (saved as [ ]).
                    </p>
                  )}
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Flags & Multiple Images */}
          <div className="space-y-5">
            <section className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-2xs space-y-3">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-slate-900">
                  Storefront Badges
                </h2>
                <p className="text-xs text-slate-500">
                  Toggle promotion and shipping flags.
                </p>
              </div>

              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5">
                <span className="text-xs font-semibold text-slate-800">
                  On Sale
                </span>
                <input
                  type="checkbox"
                  checked={form.onSale}
                  onChange={(e) => setField("onSale", e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600/30"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5">
                <span className="text-xs font-semibold text-slate-800">
                  Free Shipping
                </span>
                <input
                  type="checkbox"
                  checked={form.freeShipping}
                  onChange={(e) => setField("freeShipping", e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600/30"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5">
                <span className="text-xs font-semibold text-slate-800">
                  Popular Item
                </span>
                <input
                  type="checkbox"
                  checked={form.isPopular}
                  onChange={(e) => setField("isPopular", e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600/30"
                />
              </label>
            </section>

            {/* Multiple Images Upload & URL */}
            <section className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-2xs space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-slate-900">
                  Product Images ({form.images.length})
                </h2>
                <p className="text-xs text-slate-500">
                  Upload multiple image files at once or add image paths/URLs.
                </p>
              </div>

              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-emerald-400 bg-emerald-50/50 px-3.5 py-3 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-50">
                <LuImagePlus className="h-4 w-4 text-emerald-600" />
                <span>Upload Multiple Images</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleMultipleFilesChange}
                  className="hidden"
                />
              </label>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={imageUrlDraft}
                  onChange={(e) => setImageUrlDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddImageUrl();
                    }
                  }}
                  placeholder="/products/item.jpg or https://..."
                  className="h-10 min-w-0 flex-1 rounded-xl border border-slate-300 bg-slate-50/50 px-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
                <button
                  type="button"
                  onClick={handleAddImageUrl}
                  className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1 rounded-xl bg-slate-900 px-3 text-xs font-semibold text-white transition hover:bg-slate-800"
                >
                  <LuPlus className="h-4 w-4" />
                  <span>Add</span>
                </button>
              </div>

              {errors.images && (
                <p className="text-xs font-medium text-rose-600">
                  {errors.images}
                </p>
              )}

              {form.images.length > 0 ? (
                <div className="grid grid-cols-2 gap-2.5">
                  {form.images.map((img, idx) => (
                    <div
                      key={img.id}
                      className="group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                    >
                      <img
                        src={img.url}
                        alt={`Product image ${idx + 1}`}
                        className="h-24 w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(img.id)}
                        aria-label={`Remove image ${idx + 1}`}
                        className="absolute right-1.5 top-1.5 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-white/95 text-rose-600 shadow-2xs transition hover:bg-rose-600 hover:text-white"
                      >
                        <LuTrash2 className="h-3.5 w-3.5" />
                      </button>
                      <p className="truncate px-2 py-1 text-[10px] text-slate-500">
                        {img.url.startsWith("data:")
                          ? `Uploaded file #${idx + 1}`
                          : img.url}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-center text-xs text-slate-500">
                  No images added yet.
                </p>
              )}
            </section>
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="flex flex-col-reverse gap-2.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs sm:flex-row sm:items-center sm:justify-end">
          <Link
            href="/products"
            className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-4 text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-xs sm:text-sm font-semibold text-white shadow-2xs transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <LuSave className="h-4 w-4" />
            <span>
              {isSubmitting
                ? isEditMode
                  ? "Updating..."
                  : "Saving..."
                : isEditMode
                ? "Update Product"
                : "Save Product"}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}