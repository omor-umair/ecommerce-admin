// "use client";

// import { create } from "zustand";

// export const INITIAL_CATEGORY_FORM = Object.freeze({
//   name: "",
//   slug: "",
//   slugManual: false,
//   description: "",
//   image: "",
//   status: "Active", // "Active" | "Inactive"
//   isFeatured: false,
//   sortOrder: "1",
// });

// const ALLOWED_FORM_FIELDS = new Set(Object.keys(INITIAL_CATEGORY_FORM));

// function buildComparableSnapshot(form) {
//   return JSON.stringify({
//     name: String(form?.name ?? "").trim(),
//     slug: String(form?.slug ?? "").trim(),
//     description: String(form?.description ?? "").trim(),
//     image: String(form?.image ?? "").trim(),
//     status: form?.status === "Inactive" ? "Inactive" : "Active",
//     isFeatured: Boolean(form?.isFeatured),
//     sortOrder: String(form?.sortOrder ?? "1").trim(),
//   });
// }

// export const useCategoryCatalogStore = create((set, get) => ({
//   // All Categories state
//   categories: [],
//   searchQuery: "",
//   statusFilter: "all", // "all" | "Active" | "Inactive"
//   currentPage: 1,
//   defaultPageSize: 10,
//   preferredPageSize: 10,

//   // Add / Edit Category form state
//   mode: "create", // "create" | "edit"
//   editingCategoryId: null,
//   form: { ...INITIAL_CATEGORY_FORM },
//   initialSnapshot: buildComparableSnapshot(INITIAL_CATEGORY_FORM),
//   hasChanges: false,
//   errors: {},
//   isSubmitting: false,
//   submitError: "",
//   createdCategory: null,
//   updatedCategory: null,

//   setCategories: (list) =>
//     set({
//       categories: Array.isArray(list) ? list : [],
//     }),

//   upsertCategoryLocal: (cat) =>
//     set((state) => {
//       if (!cat) return state;
//       const exists = state.categories.some(
//         (c) => String(c.id) === String(cat.id)
//       );
//       if (exists) {
//         return {
//           categories: state.categories.map((c) =>
//             String(c.id) === String(cat.id) ? cat : c
//           ),
//         };
//       }
//       return {
//         categories: [cat, ...state.categories],
//       };
//     }),

//   deleteCategoryLocal: (id) =>
//     set((state) => ({
//       categories: state.categories.filter((c) => String(c.id) !== String(id)),
//     })),

//   setSearchQuery: (q) =>
//     set({
//       searchQuery: typeof q === "string" ? q : "",
//       currentPage: 1,
//     }),

//   setStatusFilter: (status) =>
//     set({
//       statusFilter:
//         status === "Active" || status === "Inactive" ? status : "all",
//       currentPage: 1,
//     }),

//   setCurrentPage: (page) => {
//     const num = Number(page);
//     if (!Number.isSafeInteger(num) || num < 1) return;
//     set({ currentPage: num });
//   },

//   setPreferredPageSize: (size) => {
//     const num = Number(size);
//     if (!Number.isSafeInteger(num) || num < 1) return;
//     set({ preferredPageSize: num, currentPage: 1 });
//   },

//   resetRowsPerPage: () =>
//     set({
//       preferredPageSize: get().defaultPageSize,
//       currentPage: 1,
//     }),

//   resetCatalogFilters: () =>
//     set({
//       searchQuery: "",
//       statusFilter: "all",
//       currentPage: 1,
//     }),

//   initCreateMode: () => {
//     const freshForm = { ...INITIAL_CATEGORY_FORM };
//     set({
//       mode: "create",
//       editingCategoryId: null,
//       form: freshForm,
//       initialSnapshot: buildComparableSnapshot(freshForm),
//       hasChanges: false,
//       errors: {},
//       isSubmitting: false,
//       submitError: "",
//       createdCategory: null,
//       updatedCategory: null,
//     });
//   },

//   initEditMode: (category) => {
//     if (!category) return;
//     const loadedForm = {
//       name: category.name || "",
//       slug: category.slug || "",
//       slugManual: true,
//       description: category.description || "",
//       image: category.image || "",
//       status: category.status === "Inactive" ? "Inactive" : "Active",
//       isFeatured: Boolean(category.isFeatured),
//       sortOrder: String(category.sortOrder ?? 1),
//     };
//     set({
//       mode: "edit",
//       editingCategoryId: category.id,
//       form: loadedForm,
//       initialSnapshot: buildComparableSnapshot(loadedForm),
//       hasChanges: false,
//       errors: {},
//       isSubmitting: false,
//       submitError: "",
//       createdCategory: null,
//       updatedCategory: null,
//     });
//   },

//   setFormField: (field, value) =>
//     set((state) => {
//       if (!ALLOWED_FORM_FIELDS.has(field)) return state;
//       const nextForm = {
//         ...state.form,
//         [field]: value,
//       };
//       const nextErrors = { ...state.errors };
//       delete nextErrors[field];

//       return {
//         form: nextForm,
//         hasChanges:
//           buildComparableSnapshot(nextForm) !== state.initialSnapshot,
//         errors: nextErrors,
//         submitError: "",
//       };
//     }),

//   patchForm: (patch) =>
//     set((state) => {
//       if (!patch || typeof patch !== "object") return state;
//       const clean = {};
//       const nextErrors = { ...state.errors };

//       for (const [k, v] of Object.entries(patch)) {
//         if (!ALLOWED_FORM_FIELDS.has(k)) continue;
//         clean[k] = v;
//         delete nextErrors[k];
//       }

//       const nextForm = {
//         ...state.form,
//         ...clean,
//       };

//       return {
//         form: nextForm,
//         hasChanges:
//           buildComparableSnapshot(nextForm) !== state.initialSnapshot,
//         errors: nextErrors,
//         submitError: "",
//       };
//     }),

//   markSavedSnapshot: () =>
//     set((state) => ({
//       initialSnapshot: buildComparableSnapshot(state.form),
//       hasChanges: false,
//     })),

//   setErrors: (errors) =>
//     set({
//       errors: errors && typeof errors === "object" ? errors : {},
//     }),

//   setIsSubmitting: (isSubmitting) =>
//     set({
//       isSubmitting: Boolean(isSubmitting),
//     }),

//   setSubmitError: (submitError) =>
//     set({
//       submitError: typeof submitError === "string" ? submitError : "",
//     }),

//   setCreatedCategory: (createdCategory) =>
//     set({
//       createdCategory: createdCategory || null,
//     }),

//   setUpdatedCategory: (updatedCategory) =>
//     set({
//       updatedCategory: updatedCategory || null,
//     }),

//   resetCategoryForm: () =>
//     set((state) => {
//       if (state.mode === "edit" && state.editingCategoryId !== null) {
//         const currentStoreCat = state.categories.find(
//           (c) => String(c.id) === String(state.editingCategoryId)
//         );
//         const restored = {
//           name: currentStoreCat?.name ?? state.form.name,
//           slug: currentStoreCat?.slug ?? state.form.slug,
//           slugManual: true,
//           description: currentStoreCat?.description ?? state.form.description,
//           image: currentStoreCat?.image ?? state.form.image,
//           status:
//             currentStoreCat?.status === "Inactive" ? "Inactive" : "Active",
//           isFeatured: Boolean(currentStoreCat?.isFeatured),
//           sortOrder: String(currentStoreCat?.sortOrder ?? 1),
//         };
//         return {
//           form: restored,
//           initialSnapshot: buildComparableSnapshot(restored),
//           hasChanges: false,
//           errors: {},
//           isSubmitting: false,
//           submitError: "",
//           updatedCategory: null,
//         };
//       }

//       const freshForm = { ...INITIAL_CATEGORY_FORM };
//       return {
//         form: freshForm,
//         initialSnapshot: buildComparableSnapshot(freshForm),
//         hasChanges: false,
//         errors: {},
//         isSubmitting: false,
//         submitError: "",
//         createdCategory: null,
//       };
//     }),
// }));
























































"use client";

import { create } from "zustand";

export const INITIAL_CATEGORY_FORM = Object.freeze({
  name: "",
  slug: "",
  slugManual: false,
  description: "",
  image: "",
  status: "Active",
  isFeatured: false,
  sortOrder: "1",
});

const ALLOWED_FORM_FIELDS = new Set(Object.keys(INITIAL_CATEGORY_FORM));

function buildComparableSnapshot(form) {
  return JSON.stringify({
    name: String(form?.name ?? "").trim(),
    slug: String(form?.slug ?? "").trim(),
    description: String(form?.description ?? "").trim(),
    image: String(form?.image ?? "").trim(),
    status: form?.status === "Inactive" ? "Inactive" : "Active",
    isFeatured: Boolean(form?.isFeatured),
    sortOrder: String(form?.sortOrder ?? "1").trim(),
  });
}

export const useCategoryCatalogStore = create((set, get) => ({
  categories: [],
  searchQuery: "",
  statusFilter: "all",
  currentPage: 1,
  defaultPageSize: 10,
  preferredPageSize: 10,

  mode: "create",
  editingCategoryId: null,
  form: { ...INITIAL_CATEGORY_FORM },
  initialSnapshot: buildComparableSnapshot(INITIAL_CATEGORY_FORM),
  hasChanges: false,
  errors: {},
  isSubmitting: false,
  submitError: "",
  createdCategory: null,
  updatedCategory: null,

  setCategories: (list) =>
    set({ categories: Array.isArray(list) ? list : [] }),

  // ✅ নতুন ক্যাটাগরি লিস্টের শুরুতে যোগ করার জন্য (AddCategoryForm থেকে কল হয়)
  prependCategory: (cat) =>
    set((state) => {
      if (!cat) return state;
      const exists = state.categories.some(
        (c) => String(c.id) === String(cat.id)
      );
      if (exists) {
        return {
          categories: state.categories.map((c) =>
            String(c.id) === String(cat.id) ? cat : c
          ),
        };
      }
      return {
        categories: [cat, ...state.categories],
      };
    }),

  upsertCategoryLocal: (cat) =>
    set((state) => {
      if (!cat) return state;
      const exists = state.categories.some(
        (c) => String(c.id) === String(cat.id)
      );
      if (exists) {
        return {
          categories: state.categories.map((c) =>
            String(c.id) === String(cat.id) ? cat : c
          ),
        };
      }
      return { categories: [cat, ...state.categories] };
    }),

  deleteCategoryLocal: (id) =>
    set((state) => ({
      categories: state.categories.filter((c) => String(c.id) !== String(id)),
    })),

  setSearchQuery: (q) =>
    set({
      searchQuery: typeof q === "string" ? q : "",
      currentPage: 1,
    }),

  setStatusFilter: (status) =>
    set({
      statusFilter:
        status === "Active" || status === "Inactive" ? status : "all",
      currentPage: 1,
    }),

  setCurrentPage: (page) => {
    const num = Number(page);
    if (!Number.isSafeInteger(num) || num < 1) return;
    set({ currentPage: num });
  },

  setPreferredPageSize: (size) => {
    const num = Number(size);
    if (!Number.isSafeInteger(num) || num < 1) return;
    set({ preferredPageSize: num, currentPage: 1 });
  },

  resetRowsPerPage: () =>
    set({
      preferredPageSize: get().defaultPageSize,
      currentPage: 1,
    }),

  resetCatalogFilters: () =>
    set({
      searchQuery: "",
      statusFilter: "all",
      currentPage: 1,
    }),

  initCreateMode: () => {
    const freshForm = { ...INITIAL_CATEGORY_FORM };
    set({
      mode: "create",
      editingCategoryId: null,
      form: freshForm,
      initialSnapshot: buildComparableSnapshot(freshForm),
      hasChanges: false,
      errors: {},
      isSubmitting: false,
      submitError: "",
      createdCategory: null,
      updatedCategory: null,
    });
  },

  initEditMode: (category) => {
    if (!category) return;
    const loadedForm = {
      name: category.name || "",
      slug: category.slug || "",
      slugManual: true,
      description: category.description || "",
      image: category.image || "",
      status: category.status === "Inactive" ? "Inactive" : "Active",
      isFeatured: Boolean(category.isFeatured),
      sortOrder: String(category.sortOrder ?? 1),
    };
    set({
      mode: "edit",
      editingCategoryId: category.id,
      form: loadedForm,
      initialSnapshot: buildComparableSnapshot(loadedForm),
      hasChanges: false,
      errors: {},
      isSubmitting: false,
      submitError: "",
      createdCategory: null,
      updatedCategory: null,
    });
  },

  setFormField: (field, value) =>
    set((state) => {
      if (!ALLOWED_FORM_FIELDS.has(field)) return state;
      const nextForm = { ...state.form, [field]: value };
      const nextErrors = { ...state.errors };
      delete nextErrors[field];
      return {
        form: nextForm,
        hasChanges:
          buildComparableSnapshot(nextForm) !== state.initialSnapshot,
        errors: nextErrors,
        submitError: "",
      };
    }),

  patchForm: (patch) =>
    set((state) => {
      if (!patch || typeof patch !== "object") return state;
      const clean = {};
      const nextErrors = { ...state.errors };
      for (const [k, v] of Object.entries(patch)) {
        if (!ALLOWED_FORM_FIELDS.has(k)) continue;
        clean[k] = v;
        delete nextErrors[k];
      }
      const nextForm = { ...state.form, ...clean };
      return {
        form: nextForm,
        hasChanges:
          buildComparableSnapshot(nextForm) !== state.initialSnapshot,
        errors: nextErrors,
        submitError: "",
      };
    }),

  markSavedSnapshot: () =>
    set((state) => ({
      initialSnapshot: buildComparableSnapshot(state.form),
      hasChanges: false,
    })),

  setErrors: (errors) =>
    set({ errors: errors && typeof errors === "object" ? errors : {} }),

  setIsSubmitting: (isSubmitting) =>
    set({ isSubmitting: Boolean(isSubmitting) }),

  setSubmitError: (submitError) =>
    set({ submitError: typeof submitError === "string" ? submitError : "" }),

  setCreatedCategory: (createdCategory) =>
    set({ createdCategory: createdCategory || null }),

  setUpdatedCategory: (updatedCategory) =>
    set({ updatedCategory: updatedCategory || null }),

  resetCategoryForm: () =>
    set((state) => {
      if (state.mode === "edit" && state.editingCategoryId !== null) {
        const currentStoreCat = state.categories.find(
          (c) => String(c.id) === String(state.editingCategoryId)
        );
        const restored = {
          name: currentStoreCat?.name ?? state.form.name,
          slug: currentStoreCat?.slug ?? state.form.slug,
          slugManual: true,
          description: currentStoreCat?.description ?? state.form.description,
          image: currentStoreCat?.image ?? state.form.image,
          status:
            currentStoreCat?.status === "Inactive" ? "Inactive" : "Active",
          isFeatured: Boolean(currentStoreCat?.isFeatured),
          sortOrder: String(currentStoreCat?.sortOrder ?? 1),
        };
        return {
          form: restored,
          initialSnapshot: buildComparableSnapshot(restored),
          hasChanges: false,
          errors: {},
          isSubmitting: false,
          submitError: "",
          updatedCategory: null,
        };
      }

      const freshForm = { ...INITIAL_CATEGORY_FORM };
      return {
        form: freshForm,
        initialSnapshot: buildComparableSnapshot(freshForm),
        hasChanges: false,
        errors: {},
        isSubmitting: false,
        submitError: "",
        createdCategory: null,
      };
    }),
}));