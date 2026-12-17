// "use client";

// import React, { useEffect } from "react";
// import {
//   LuCheck,
//   LuCircleAlert,
//   LuImagePlus,
//   LuMail,
//   LuMapPin,
//   LuPencil,
//   LuPhone,
//   LuSave,
//   LuShield,
//   LuX,
// } from "react-icons/lu";
// import { useAdminProfileStore } from "@/store/zustand/useAdminProfileStore";
// import { saveAdminProfile } from "@/features/dashboard/aip/profileService";

// function getInitials(name = "") {
//   const parts = String(name).trim().split(/\s+/).filter(Boolean);
//   if (parts.length === 0) return "A";
//   if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
//   return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
// }

// export default function AdminProfileView({
//   initialProfile,
//   className = "",
// }) {
//   const profile = useAdminProfileStore((s) => s.profile);
//   const form = useAdminProfileStore((s) => s.form);
//   const isEditing = useAdminProfileStore((s) => s.isEditing);
//   const errors = useAdminProfileStore((s) => s.errors);
//   const isSaving = useAdminProfileStore((s) => s.isSaving);
//   const statusMessage = useAdminProfileStore((s) => s.statusMessage);
//   const errorMessage = useAdminProfileStore((s) => s.errorMessage);

//   const initProfile = useAdminProfileStore((s) => s.initProfile);
//   const setIsEditing = useAdminProfileStore((s) => s.setIsEditing);
//   const setField = useAdminProfileStore((s) => s.setField);
//   const setErrors = useAdminProfileStore((s) => s.setErrors);
//   const setIsSaving = useAdminProfileStore((s) => s.setIsSaving);
//   const setFeedback = useAdminProfileStore((s) => s.setFeedback);

//   useEffect(() => {
//     if (initialProfile) {
//       initProfile(initialProfile);
//     }
//   }, [initialProfile, initProfile]);

//   const activeProfile = profile || initialProfile || {};
//   const displayAvatar = isEditing ? form.avatar : activeProfile.avatar;
//   const displayName = isEditing ? form.fullName : activeProfile.fullName;

//   const handleAvatarFile = (e) => {
//     const file = e.target.files?.[0];
//     if (!file || !file.type.startsWith("image/")) return;
//     const reader = new FileReader();
//     reader.onload = () => {
//       if (typeof reader.result === "string") {
//         setField("avatar", reader.result);
//       }
//     };
//     reader.readAsDataURL(file);
//     e.target.value = "";
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (isSaving) return;

//     setIsSaving(true);
//     setFeedback({ statusMessage: "", errorMessage: "" });

//     try {
//       const result = await saveAdminProfile(form);
//       if (!result.ok) {
//         setErrors(result.errors);
//         setFeedback({
//           errorMessage: result.message || "Please check the fields.",
//         });
//         return;
//       }

//       initProfile(result.profile);
//       setIsEditing(false);
//       setFeedback({ statusMessage: result.message });
//     } catch {
//       setFeedback({ errorMessage: "Could not save profile changes." });
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   return (
//     <div className={`space-y-5 ${className}`}>
//       {/* Header */}
//       <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//         <div>
//           <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
//             Admin Profile
//           </h1>
//           <p className="text-xs sm:text-sm text-slate-500">
//             View and update your administrator account information.
//           </p>
//         </div>

//         {!isEditing ? (
//           <button
//             type="button"
//             onClick={() => setIsEditing(true)}
//             className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 text-xs sm:text-sm font-semibold text-white shadow-2xs transition hover:bg-emerald-700"
//           >
//             <LuPencil className="h-4 w-4" />
//             <span>Edit Profile</span>
//           </button>
//         ) : (
//           <button
//             type="button"
//             onClick={() => setIsEditing(false)}
//             disabled={isSaving}
//             className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
//           >
//             <LuX className="h-4 w-4" />
//             <span>Cancel</span>
//           </button>
//         )}
//       </div>

//       {/* Feedback Banners */}
//       {statusMessage && (
//         <div
//           role="status"
//           className="flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/90 p-4 text-sm font-medium text-emerald-900"
//         >
//           <LuCheck className="h-4 w-4 shrink-0 text-emerald-600" />
//           <span>{statusMessage}</span>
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

//       <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
//         {/* Summary Card */}
//         <section className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
//           <div className="flex items-center gap-4">
//             {displayAvatar ? (
//               <img
//                 src={displayAvatar}
//                 alt={displayName || "Admin"}
//                 className="h-16 w-16 shrink-0 rounded-2xl border border-slate-200 object-cover"
//               />
//             ) : (
//               <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-lg font-bold text-white">
//                 {getInitials(displayName)}
//               </div>
//             )}

//             <div className="min-w-0">
//               <h2 className="truncate text-base sm:text-lg font-bold text-slate-900">
//                 {activeProfile.fullName || "Admin User"}
//               </h2>
//               <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-600/20">
//                 <LuShield className="h-3.5 w-3.5" />
//                 <span>{activeProfile.role || "Administrator"}</span>
//               </span>
//             </div>
//           </div>

//           {activeProfile.bio && (
//             <p className="border-t border-slate-100 pt-3 text-xs sm:text-sm leading-relaxed text-slate-600">
//               {activeProfile.bio}
//             </p>
//           )}

//           <div className="space-y-2.5 border-t border-slate-100 pt-3.5 text-xs sm:text-sm text-slate-700">
//             <div className="flex items-center gap-2.5 truncate">
//               <LuMail className="h-4 w-4 shrink-0 text-slate-400" />
//               <span className="truncate">{activeProfile.email || "—"}</span>
//             </div>
//             <div className="flex items-center gap-2.5">
//               <LuPhone className="h-4 w-4 shrink-0 text-slate-400" />
//               <span className="tabular-nums">{activeProfile.phone || "—"}</span>
//             </div>
//             <div className="flex items-center gap-2.5">
//               <LuMapPin className="h-4 w-4 shrink-0 text-slate-400" />
//               <span>{activeProfile.location || "—"}</span>
//             </div>
//           </div>
//         </section>

//         {/* Details / Edit Form Card */}
//         <section className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs lg:col-span-2">
//           {!isEditing ? (
//             <div className="space-y-4">
//               <div className="border-b border-slate-100 pb-3">
//                 <h2 className="text-base font-bold text-slate-900">
//                   Account Details
//                 </h2>
//                 <p className="text-xs text-slate-500">
//                   Click &ldquo;Edit Profile&rdquo; to update your contact info or avatar.
//                 </p>
//               </div>

//               <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
//                 <div className="rounded-xl bg-slate-50/80 p-3.5">
//                   <dt className="text-xs font-medium text-slate-500">Full Name</dt>
//                   <dd className="mt-1 font-semibold text-slate-900">
//                     {activeProfile.fullName || "—"}
//                   </dd>
//                 </div>

//                 <div className="rounded-xl bg-slate-50/80 p-3.5">
//                   <dt className="text-xs font-medium text-slate-500">Role</dt>
//                   <dd className="mt-1 font-semibold text-slate-900">
//                     {activeProfile.role || "—"}
//                   </dd>
//                 </div>

//                 <div className="rounded-xl bg-slate-50/80 p-3.5">
//                   <dt className="text-xs font-medium text-slate-500">Email</dt>
//                   <dd className="mt-1 font-semibold text-slate-900 break-all">
//                     {activeProfile.email || "—"}
//                   </dd>
//                 </div>

//                 <div className="rounded-xl bg-slate-50/80 p-3.5">
//                   <dt className="text-xs font-medium text-slate-500">Phone</dt>
//                   <dd className="mt-1 font-semibold text-slate-900 tabular-nums">
//                     {activeProfile.phone || "—"}
//                   </dd>
//                 </div>

//                 <div className="rounded-xl bg-slate-50/80 p-3.5 sm:col-span-2">
//                   <dt className="text-xs font-medium text-slate-500">Location</dt>
//                   <dd className="mt-1 font-semibold text-slate-900">
//                     {activeProfile.location || "—"}
//                   </dd>
//                 </div>
//               </dl>
//             </div>
//           ) : (
//             <form onSubmit={handleSubmit} noValidate className="space-y-4">
//               <div className="border-b border-slate-100 pb-3">
//                 <h2 className="text-base font-bold text-slate-900">
//                   Edit Profile Information
//                 </h2>
//                 <p className="text-xs text-slate-500">
//                   Update name, email, phone, location, bio, and avatar.
//                 </p>
//               </div>

//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                 <div>
//                   <label
//                     htmlFor="prof-name"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Full Name <span className="text-rose-600">*</span>
//                   </label>
//                   <input
//                     id="prof-name"
//                     type="text"
//                     value={form.fullName}
//                     onChange={(e) => setField("fullName", e.target.value)}
//                     className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
//                       errors.fullName
//                         ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
//                         : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
//                     }`}
//                   />
//                   {errors.fullName && (
//                     <p className="mt-1 text-xs font-medium text-rose-600">
//                       {errors.fullName}
//                     </p>
//                   )}
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="prof-email"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Email <span className="text-rose-600">*</span>
//                   </label>
//                   <input
//                     id="prof-email"
//                     type="email"
//                     value={form.email}
//                     onChange={(e) => setField("email", e.target.value)}
//                     className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
//                       errors.email
//                         ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
//                         : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
//                     }`}
//                   />
//                   {errors.email && (
//                     <p className="mt-1 text-xs font-medium text-rose-600">
//                       {errors.email}
//                     </p>
//                   )}
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="prof-phone"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Phone
//                   </label>
//                   <input
//                     id="prof-phone"
//                     type="text"
//                     value={form.phone}
//                     onChange={(e) => setField("phone", e.target.value)}
//                     className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="prof-location"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Location
//                   </label>
//                   <input
//                     id="prof-location"
//                     type="text"
//                     value={form.location}
//                     onChange={(e) => setField("location", e.target.value)}
//                     className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label
//                   htmlFor="prof-avatar"
//                   className="mb-1.5 block text-xs font-semibold text-slate-700"
//                 >
//                   Avatar URL or Path
//                 </label>
//                 <div className="flex flex-col gap-2 sm:flex-row">
//                   <input
//                     id="prof-avatar"
//                     type="text"
//                     value={form.avatar}
//                     onChange={(e) => setField("avatar", e.target.value)}
//                     placeholder="/avatars/admin.jpg or https://..."
//                     className={`h-10 min-w-0 flex-1 rounded-xl border px-3.5 text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
//                       errors.avatar
//                         ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
//                         : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
//                     }`}
//                   />

//                   <label className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100">
//                     <LuImagePlus className="h-4 w-4 text-emerald-600" />
//                     <span>Upload</span>
//                     <input
//                       type="file"
//                       accept="image/*"
//                       onChange={handleAvatarFile}
//                       className="hidden"
//                     />
//                   </label>
//                 </div>
//                 {errors.avatar && (
//                   <p className="mt-1 text-xs font-medium text-rose-600">
//                     {errors.avatar}
//                   </p>
//                 )}
//               </div>

//               <div>
//                 <label
//                   htmlFor="prof-bio"
//                   className="mb-1.5 block text-xs font-semibold text-slate-700"
//                 >
//                   Bio
//                 </label>
//                 <textarea
//                   id="prof-bio"
//                   rows={3}
//                   value={form.bio}
//                   onChange={(e) => setField("bio", e.target.value)}
//                   className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-3.5 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
//                 />
//               </div>

//               <div className="flex justify-end gap-2 pt-1">
//                 <button
//                   type="button"
//                   onClick={() => setIsEditing(false)}
//                   disabled={isSaving}
//                   className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-4 text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={isSaving}
//                   className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-xs sm:text-sm font-semibold text-white shadow-2xs transition hover:bg-emerald-700 disabled:opacity-50"
//                 >
//                   <LuSave className="h-4 w-4" />
//                   <span>{isSaving ? "Saving..." : "Save Changes"}</span>
//                 </button>
//               </div>
//             </form>
//           )}
//         </section>
//       </div>
//     </div>
//   );
// }


























// "use client";

// import React, { useEffect } from "react";
// import {
//   LuCheck,
//   LuCircleAlert,
//   LuImagePlus,
//   LuMail,
//   LuMapPin,
//   LuPencil,
//   LuPhone,
//   LuSave,
//   LuShield,
//   LuX,
// } from "react-icons/lu";
// import { useAdminProfileStore } from "@/store/zustand/useAdminProfileStore";
// import { saveAdminProfile } from "@/features/dashboard/aip/profileService";

// function getInitials(name = "") {
//   const parts = String(name).trim().split(/\s+/).filter(Boolean);
//   if (parts.length === 0) return "A";
//   if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
//   return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
// }

// export default function AdminProfileView({ initialProfile, className = "" }) {
//   const profile = useAdminProfileStore((s) => s.profile);
//   const form = useAdminProfileStore((s) => s.form);
//   const isEditing = useAdminProfileStore((s) => s.isEditing);
//   const errors = useAdminProfileStore((s) => s.errors);
//   const isSaving = useAdminProfileStore((s) => s.isSaving);
//   const statusMessage = useAdminProfileStore((s) => s.statusMessage);
//   const errorMessage = useAdminProfileStore((s) => s.errorMessage);

//   const initProfile = useAdminProfileStore((s) => s.initProfile);
//   const setIsEditing = useAdminProfileStore((s) => s.setIsEditing);
//   const setField = useAdminProfileStore((s) => s.setField);
//   const setErrors = useAdminProfileStore((s) => s.setErrors);
//   const setIsSaving = useAdminProfileStore((s) => s.setIsSaving);
//   const setFeedback = useAdminProfileStore((s) => s.setFeedback);

//   // ✅ Zustand store init করা হচ্ছে (setState-in-effect এরর নয়, কারণ এটি external store)
//   useEffect(() => {
//     if (initialProfile) {
//       initProfile(initialProfile);
//     }
//   }, [initialProfile, initProfile]);

//   const activeProfile = profile || initialProfile || {};
//   const displayAvatar = isEditing ? form.avatar : activeProfile.avatar;
//   const displayName = isEditing ? form.fullName : activeProfile.fullName;

//   const handleAvatarFile = (e) => {
//     const file = e.target.files?.[0];
//     if (!file || !file.type.startsWith("image/")) return;
//     const reader = new FileReader();
//     reader.onload = () => {
//       if (typeof reader.result === "string") {
//         setField("avatar", reader.result);
//       }
//     };
//     reader.readAsDataURL(file);
//     e.target.value = "";
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (isSaving) return;

//     setIsSaving(true);
//     setFeedback({ statusMessage: "", errorMessage: "" });

//     try {
//       const result = await saveAdminProfile(form);
//       if (!result.ok) {
//         setErrors(result.errors);
//         setFeedback({
//           errorMessage: result.message || "Please check the fields.",
//         });
//         return;
//       }

//       initProfile(result.profile);
//       setIsEditing(false);
//       setFeedback({ statusMessage: result.message });
//     } catch {
//       setFeedback({ errorMessage: "Could not save profile changes." });
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   return (
//     <div className={`space-y-5 ${className}`}>
//       {/* Header */}
//       <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//         <div>
//           <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
//             Admin Profile
//           </h1>
//           <p className="text-xs sm:text-sm text-slate-500">
//             View and update your administrator account information.
//           </p>
//         </div>

//         {!isEditing ? (
//           <button
//             type="button"
//             onClick={() => setIsEditing(true)}
//             className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 text-xs sm:text-sm font-semibold text-white shadow-2xs transition hover:bg-emerald-700"
//           >
//             <LuPencil className="h-4 w-4" />
//             <span>Edit Profile</span>
//           </button>
//         ) : (
//           <button
//             type="button"
//             onClick={() => setIsEditing(false)}
//             disabled={isSaving}
//             className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
//           >
//             <LuX className="h-4 w-4" />
//             <span>Cancel</span>
//           </button>
//         )}
//       </div>

//       {/* Feedback Banners */}
//       {statusMessage && (
//         <div
//           role="status"
//           className="flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/90 p-4 text-sm font-medium text-emerald-900"
//         >
//           <LuCheck className="h-4 w-4 shrink-0 text-emerald-600" />
//           <span>{statusMessage}</span>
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

//       <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
//         {/* Summary Card */}
//         <section className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
//           <div className="flex items-center gap-4">
//             {displayAvatar ? (
//               <img
//                 src={displayAvatar}
//                 alt={displayName || "Admin"}
//                 className="h-16 w-16 shrink-0 rounded-2xl border border-slate-200 object-cover"
//               />
//             ) : (
//               <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-lg font-bold text-white">
//                 {getInitials(displayName)}
//               </div>
//             )}

//             <div className="min-w-0">
//               <h2 className="truncate text-base sm:text-lg font-bold text-slate-900">
//                 {activeProfile.fullName || "Admin User"}
//               </h2>
//               <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-600/20">
//                 <LuShield className="h-3.5 w-3.5" />
//                 <span>{activeProfile.role || "Administrator"}</span>
//               </span>
//             </div>
//           </div>

//           {activeProfile.bio && (
//             <p className="border-t border-slate-100 pt-3 text-xs sm:text-sm leading-relaxed text-slate-600">
//               {activeProfile.bio}
//             </p>
//           )}

//           <div className="space-y-2.5 border-t border-slate-100 pt-3.5 text-xs sm:text-sm text-slate-700">
//             <div className="flex items-center gap-2.5 truncate">
//               <LuMail className="h-4 w-4 shrink-0 text-slate-400" />
//               <span className="truncate">{activeProfile.email || "—"}</span>
//             </div>
//             <div className="flex items-center gap-2.5">
//               <LuPhone className="h-4 w-4 shrink-0 text-slate-400" />
//               <span className="tabular-nums">{activeProfile.phone || "—"}</span>
//             </div>
//             <div className="flex items-center gap-2.5">
//               <LuMapPin className="h-4 w-4 shrink-0 text-slate-400" />
//               <span>{activeProfile.location || "—"}</span>
//             </div>
//           </div>
//         </section>

//         {/* Details / Edit Form Card */}
//         <section className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs lg:col-span-2">
//           {!isEditing ? (
//             <div className="space-y-4">
//               <div className="border-b border-slate-100 pb-3">
//                 <h2 className="text-base font-bold text-slate-900">
//                   Account Details
//                 </h2>
//                 <p className="text-xs text-slate-500">
//                   Click &ldquo;Edit Profile&rdquo; to update your contact info or avatar.
//                 </p>
//               </div>

//               <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
//                 <div className="rounded-xl bg-slate-50/80 p-3.5">
//                   <dt className="text-xs font-medium text-slate-500">Full Name</dt>
//                   <dd className="mt-1 font-semibold text-slate-900">
//                     {activeProfile.fullName || "—"}
//                   </dd>
//                 </div>

//                 <div className="rounded-xl bg-slate-50/80 p-3.5">
//                   <dt className="text-xs font-medium text-slate-500">Role</dt>
//                   <dd className="mt-1 font-semibold text-slate-900">
//                     {activeProfile.role || "—"}
//                   </dd>
//                 </div>

//                 <div className="rounded-xl bg-slate-50/80 p-3.5">
//                   <dt className="text-xs font-medium text-slate-500">Email</dt>
//                   <dd className="mt-1 font-semibold text-slate-900 break-all">
//                     {activeProfile.email || "—"}
//                   </dd>
//                 </div>

//                 <div className="rounded-xl bg-slate-50/80 p-3.5">
//                   <dt className="text-xs font-medium text-slate-500">Phone</dt>
//                   <dd className="mt-1 font-semibold text-slate-900 tabular-nums">
//                     {activeProfile.phone || "—"}
//                   </dd>
//                 </div>

//                 <div className="rounded-xl bg-slate-50/80 p-3.5 sm:col-span-2">
//                   <dt className="text-xs font-medium text-slate-500">Location</dt>
//                   <dd className="mt-1 font-semibold text-slate-900">
//                     {activeProfile.location || "—"}
//                   </dd>
//                 </div>
//               </dl>
//             </div>
//           ) : (
//             <form onSubmit={handleSubmit} noValidate className="space-y-4">
//               <div className="border-b border-slate-100 pb-3">
//                 <h2 className="text-base font-bold text-slate-900">
//                   Edit Profile Information
//                 </h2>
//                 <p className="text-xs text-slate-500">
//                   Update name, email, phone, location, bio, and avatar.
//                 </p>
//               </div>

//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                 <div>
//                   <label
//                     htmlFor="prof-name"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Full Name <span className="text-rose-600">*</span>
//                   </label>
//                   <input
//                     id="prof-name"
//                     type="text"
//                     value={form.fullName}
//                     onChange={(e) => setField("fullName", e.target.value)}
//                     className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
//                       errors.fullName
//                         ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
//                         : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
//                     }`}
//                   />
//                   {errors.fullName && (
//                     <p className="mt-1 text-xs font-medium text-rose-600">
//                       {errors.fullName}
//                     </p>
//                   )}
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="prof-email"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Email <span className="text-rose-600">*</span>
//                   </label>
//                   <input
//                     id="prof-email"
//                     type="email"
//                     value={form.email}
//                     onChange={(e) => setField("email", e.target.value)}
//                     className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
//                       errors.email
//                         ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
//                         : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
//                     }`}
//                   />
//                   {errors.email && (
//                     <p className="mt-1 text-xs font-medium text-rose-600">
//                       {errors.email}
//                     </p>
//                   )}
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="prof-phone"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Phone
//                   </label>
//                   <input
//                     id="prof-phone"
//                     type="text"
//                     value={form.phone}
//                     onChange={(e) => setField("phone", e.target.value)}
//                     className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="prof-location"
//                     className="mb-1.5 block text-xs font-semibold text-slate-700"
//                   >
//                     Location
//                   </label>
//                   <input
//                     id="prof-location"
//                     type="text"
//                     value={form.location}
//                     onChange={(e) => setField("location", e.target.value)}
//                     className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label
//                   htmlFor="prof-avatar"
//                   className="mb-1.5 block text-xs font-semibold text-slate-700"
//                 >
//                   Avatar URL or Path
//                 </label>
//                 <div className="flex flex-col gap-2 sm:flex-row">
//                   <input
//                     id="prof-avatar"
//                     type="text"
//                     value={form.avatar}
//                     onChange={(e) => setField("avatar", e.target.value)}
//                     placeholder="/avatars/admin.jpg or https://..."
//                     className={`h-10 min-w-0 flex-1 rounded-xl border px-3.5 text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
//                       errors.avatar
//                         ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
//                         : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
//                     }`}
//                   />

//                   <label className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100">
//                     <LuImagePlus className="h-4 w-4 text-emerald-600" />
//                     <span>Upload</span>
//                     <input
//                       type="file"
//                       accept="image/*"
//                       onChange={handleAvatarFile}
//                       className="hidden"
//                     />
//                   </label>
//                 </div>
//                 {errors.avatar && (
//                   <p className="mt-1 text-xs font-medium text-rose-600">
//                     {errors.avatar}
//                   </p>
//                 )}
//               </div>

//               <div>
//                 <label
//                   htmlFor="prof-bio"
//                   className="mb-1.5 block text-xs font-semibold text-slate-700"
//                 >
//                   Bio
//                 </label>
//                 <textarea
//                   id="prof-bio"
//                   rows={3}
//                   value={form.bio}
//                   onChange={(e) => setField("bio", e.target.value)}
//                   className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-3.5 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
//                 />
//               </div>

//               <div className="flex justify-end gap-2 pt-1">
//                 <button
//                   type="button"
//                   onClick={() => setIsEditing(false)}
//                   disabled={isSaving}
//                   className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-4 text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={isSaving}
//                   className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-xs sm:text-sm font-semibold text-white shadow-2xs transition hover:bg-emerald-700 disabled:opacity-50"
//                 >
//                   <LuSave className="h-4 w-4" />
//                   <span>{isSaving ? "Saving..." : "Save Changes"}</span>
//                 </button>
//               </div>
//             </form>
//           )}
//         </section>
//       </div>
//     </div>
//   );
// }
















"use client";

import React, { useEffect } from "react";
import {
  LuCheck,
  LuCircleAlert,
  LuImagePlus,
  LuMail,
  LuMapPin,
  LuPencil,
  LuPhone,
  LuSave,
  LuShield,
  LuX,
} from "react-icons/lu";
import { useAdminProfileStore } from "@/store/zustand/useAdminProfileStore";
import { saveAdminProfile } from "@/features/dashboard/aip/profileService";

function getInitials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "A";
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function AdminProfileView({ initialProfile, className = "" }) {
  const profile = useAdminProfileStore((s) => s.profile);
  const form = useAdminProfileStore((s) => s.form);
  const isEditing = useAdminProfileStore((s) => s.isEditing);
  const errors = useAdminProfileStore((s) => s.errors);
  const isSaving = useAdminProfileStore((s) => s.isSaving);
  const statusMessage = useAdminProfileStore((s) => s.statusMessage);
  const errorMessage = useAdminProfileStore((s) => s.errorMessage);

  const initProfile = useAdminProfileStore((s) => s.initProfile);
  const setIsEditing = useAdminProfileStore((s) => s.setIsEditing);
  const setField = useAdminProfileStore((s) => s.setField);
  const setErrors = useAdminProfileStore((s) => s.setErrors);
  const setIsSaving = useAdminProfileStore((s) => s.setIsSaving);
  const setFeedback = useAdminProfileStore((s) => s.setFeedback);

  // ✅ initialProfile?.id এর উপর নির্ভর করে একবারই init হবে
  useEffect(() => {
    if (initialProfile) {
      initProfile(initialProfile);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialProfile?.id]);

  const activeProfile = profile || initialProfile || {};
  const displayAvatar = isEditing ? form.avatar : activeProfile.avatar;
  const displayName = isEditing ? form.fullName : activeProfile.fullName;

  const handleAvatarFile = (e) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setField("avatar", reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSaving) return;

    setIsSaving(true);
    setFeedback({ statusMessage: "", errorMessage: "" });

    try {
      const result = await saveAdminProfile(form);
      if (!result.ok) {
        setErrors(result.errors || {});
        setFeedback({
          errorMessage: result.message || "Please check the fields.",
        });
        return;
      }

      // ✅ সেভ সফল হলে নতুন প্রোফাইল স্টোরে বসান
      initProfile(result.profile);
      setIsEditing(false);
      setFeedback({ statusMessage: result.message });
    } catch (err) {
      console.error("Admin profile save error:", err);
      setFeedback({ errorMessage: "Could not save profile changes." });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className={`space-y-5 ${className}`}>
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Admin Profile
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            View and update your administrator account information.
          </p>
        </div>

        {!isEditing ? (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 text-xs sm:text-sm font-semibold text-white shadow-2xs transition hover:bg-emerald-700"
          >
            <LuPencil className="h-4 w-4" />
            <span>Edit Profile</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            disabled={isSaving}
            className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
          >
            <LuX className="h-4 w-4" />
            <span>Cancel</span>
          </button>
        )}
      </div>

      {/* Feedback Banners */}
      {statusMessage && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/90 p-4 text-sm font-medium text-emerald-900"
        >
          <LuCheck className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>{statusMessage}</span>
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

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Summary Card */}
        <section className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
          <div className="flex items-center gap-4">
            {displayAvatar ? (
              <img
                src={displayAvatar}
                alt={displayName || "Admin"}
                className="h-16 w-16 shrink-0 rounded-2xl border border-slate-200 object-cover"
              />
            ) : (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-lg font-bold text-white">
                {getInitials(displayName)}
              </div>
            )}

            <div className="min-w-0">
              <h2 className="truncate text-base sm:text-lg font-bold text-slate-900">
                {activeProfile.fullName || "Admin User"}
              </h2>
              <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-600/20">
                <LuShield className="h-3.5 w-3.5" />
                <span>{activeProfile.role || "Administrator"}</span>
              </span>
            </div>
          </div>

          {activeProfile.bio && (
            <p className="border-t border-slate-100 pt-3 text-xs sm:text-sm leading-relaxed text-slate-600">
              {activeProfile.bio}
            </p>
          )}

          <div className="space-y-2.5 border-t border-slate-100 pt-3.5 text-xs sm:text-sm text-slate-700">
            <div className="flex items-center gap-2.5 truncate">
              <LuMail className="h-4 w-4 shrink-0 text-slate-400" />
              <span className="truncate">{activeProfile.email || "—"}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <LuPhone className="h-4 w-4 shrink-0 text-slate-400" />
              <span className="tabular-nums">{activeProfile.phone || "—"}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <LuMapPin className="h-4 w-4 shrink-0 text-slate-400" />
              <span>{activeProfile.location || "—"}</span>
            </div>
          </div>
        </section>

        {/* Details / Edit Form Card */}
        <section className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs lg:col-span-2">
          {!isEditing ? (
            <div className="space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-slate-900">
                  Account Details
                </h2>
                <p className="text-xs text-slate-500">
                  Click &ldquo;Edit Profile&rdquo; to update your contact info or avatar.
                </p>
              </div>

              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
                <div className="rounded-xl bg-slate-50/80 p-3.5">
                  <dt className="text-xs font-medium text-slate-500">Full Name</dt>
                  <dd className="mt-1 font-semibold text-slate-900">
                    {activeProfile.fullName || "—"}
                  </dd>
                </div>

                <div className="rounded-xl bg-slate-50/80 p-3.5">
                  <dt className="text-xs font-medium text-slate-500">Role</dt>
                  <dd className="mt-1 font-semibold text-slate-900">
                    {activeProfile.role || "—"}
                  </dd>
                </div>

                <div className="rounded-xl bg-slate-50/80 p-3.5">
                  <dt className="text-xs font-medium text-slate-500">Email</dt>
                  <dd className="mt-1 font-semibold text-slate-900 break-all">
                    {activeProfile.email || "—"}
                  </dd>
                </div>

                <div className="rounded-xl bg-slate-50/80 p-3.5">
                  <dt className="text-xs font-medium text-slate-500">Phone</dt>
                  <dd className="mt-1 font-semibold text-slate-900 tabular-nums">
                    {activeProfile.phone || "—"}
                  </dd>
                </div>

                <div className="rounded-xl bg-slate-50/80 p-3.5 sm:col-span-2">
                  <dt className="text-xs font-medium text-slate-500">Location</dt>
                  <dd className="mt-1 font-semibold text-slate-900">
                    {activeProfile.location || "—"}
                  </dd>
                </div>
              </dl>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-slate-900">
                  Edit Profile Information
                </h2>
                <p className="text-xs text-slate-500">
                  Update name, email, phone, location, bio, and avatar.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="prof-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Full Name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="prof-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setField("fullName", e.target.value)}
                    className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.fullName
                        ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
                        : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="prof-email"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Email <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="prof-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setField("email", e.target.value)}
                    className={`h-10 w-full rounded-xl border px-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.email
                        ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
                        : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="prof-phone"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Phone
                  </label>
                  <input
                    id="prof-phone"
                    type="text"
                    value={form.phone}
                    onChange={(e) => setField("phone", e.target.value)}
                    className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="prof-location"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Location
                  </label>
                  <input
                    id="prof-location"
                    type="text"
                    value={form.location}
                    onChange={(e) => setField("location", e.target.value)}
                    className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="prof-avatar"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Avatar URL or Path
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    id="prof-avatar"
                    type="text"
                    value={form.avatar}
                    onChange={(e) => setField("avatar", e.target.value)}
                    placeholder="/avatars/admin.jpg or https://..."
                    className={`h-10 min-w-0 flex-1 rounded-xl border px-3.5 text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.avatar
                        ? "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20"
                        : "border-slate-300 bg-slate-50/50 focus:border-emerald-600 focus:ring-emerald-600/20"
                    }`}
                  />

                  <label className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100">
                    <LuImagePlus className="h-4 w-4 text-emerald-600" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarFile}
                      className="hidden"
                    />
                  </label>
                </div>
                {errors.avatar && (
                  <p className="mt-1 text-xs font-medium text-rose-600">
                    {errors.avatar}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="prof-bio"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Bio
                </label>
                <textarea
                  id="prof-bio"
                  rows={3}
                  value={form.bio}
                  onChange={(e) => setField("bio", e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-3.5 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  disabled={isSaving}
                  className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-4 text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-xs sm:text-sm font-semibold text-white shadow-2xs transition hover:bg-emerald-700 disabled:opacity-50"
                >
                  <LuSave className="h-4 w-4" />
                  <span>{isSaving ? "Saving..." : "Save Changes"}</span>
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}