// "use client";

// import { create } from "zustand";

// export const INITIAL_PRODUCT_FORM = Object.freeze({
//   title: "",
//   brand: "",
//   category: "fruits-vegetables",
//   unit: "",
//   weight: "",
//   price: "",
//   oldPrice: "",
//   discount: "",
//   rating: "0",
//   reviewCount: "0",
//   stock: "",
//   onSale: false,
//   freeShipping: false,
//   isPopular: false,
//   sizesInput: "", // কমা বা Enter দিয়ে একাধিক size (যেমন: S, M, L)
//   colorsInput: "", // কমা বা Enter দিয়ে একাধিক color (যেমন: Green, Black)
//   images: [], // { id, url } অ্যারে
//   description: "",
// });

// const ALLOWED_FIELDS = new Set(Object.keys(INITIAL_PRODUCT_FORM));

// export const useAddProductStore = create((set) => ({
//   form: { ...INITIAL_PRODUCT_FORM },
//   errors: {},
//   isSubmitting: false,
//   submitError: "",
//   createdProduct: null,

//   setField: (field, value) =>
//     set((state) => {
//       if (!ALLOWED_FIELDS.has(field)) return state;
//       const nextErrors = { ...state.errors };
//       delete nextErrors[field];
//       return {
//         form: {
//           ...state.form,
//           [field]: value,
//         },
//         errors: nextErrors,
//         submitError: "",
//       };
//     }),

//   patchForm: (patch) =>
//     set((state) => {
//       if (!patch || typeof patch !== "object") return state;
//       const cleanPatch = {};
//       const nextErrors = { ...state.errors };

//       for (const [key, val] of Object.entries(patch)) {
//         if (!ALLOWED_FIELDS.has(key)) continue;
//         cleanPatch[key] = val;
//         delete nextErrors[key];
//       }

//       return {
//         form: {
//           ...state.form,
//           ...cleanPatch,
//         },
//         errors: nextErrors,
//         submitError: "",
//       };
//     }),

//   addImage: (url) =>
//     set((state) => {
//       const trimmed = typeof url === "string" ? url.trim() : "";
//       if (!trimmed) return state;
//       const nextErrors = { ...state.errors };
//       delete nextErrors.images;
//       return {
//         form: {
//           ...state.form,
//           images: [
//             ...state.form.images,
//             {
//               id: `img_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
//               url: trimmed,
//             },
//           ],
//         },
//         errors: nextErrors,
//         submitError: "",
//       };
//     }),

//   removeImage: (id) =>
//     set((state) => ({
//       form: {
//         ...state.form,
//         images: state.form.images.filter((img) => img.id !== id),
//       },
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

//   setCreatedProduct: (createdProduct) =>
//     set({
//       createdProduct: createdProduct || null,
//     }),

//   resetForm: () =>
//     set({
//       form: {
//         ...INITIAL_PRODUCT_FORM,
//         images: [],
//       },
//       errors: {},
//       isSubmitting: false,
//       submitError: "",
//       createdProduct: null,
//     }),
// }));











"use client";

import { create } from "zustand";

export const INITIAL_PRODUCT_FORM = Object.freeze({
  title: "",
  brand: "",
  category: "fruits-vegetables",
  unit: "",
  weight: "",
  price: "",
  oldPrice: "",
  discount: "",
  rating: "0",
  reviewCount: "0", // ✅ অটো-কাউন্ট হবে, ফর্ম থেকে ম্যানুয়ালি দরকার নেই
  stock: "",
  onSale: false,
  freeShipping: false,
  isPopular: false,
  sizes: [],
  colors: [],
  images: [],
  description: "",
});

const ALLOWED_FIELDS = new Set(Object.keys(INITIAL_PRODUCT_FORM));

function normalizeTagList(list) {
  if (!Array.isArray(list)) return [];
  const seen = new Set();
  for (const item of list) {
    if (typeof item !== "string") continue;
    const cleaned = item.trim().slice(0, 40);
    if (cleaned) seen.add(cleaned);
  }
  return Array.from(seen).slice(0, 30);
}

export const useAddProductStore = create((set) => ({
  form: {
    ...INITIAL_PRODUCT_FORM,
    sizes: [],
    colors: [],
    images: [],
  },
  errors: {},
  isSubmitting: false,
  submitError: "",
  createdProduct: null,

  setField: (field, value) =>
    set((state) => {
      if (!ALLOWED_FIELDS.has(field)) return state;
      const nextErrors = { ...state.errors };
      delete nextErrors[field];
      return {
        form: {
          ...state.form,
          [field]: value,
        },
        errors: nextErrors,
        submitError: "",
      };
    }),

  addSize: (rawSize) =>
    set((state) => {
      const parts = String(rawSize || "")
        .split(/[\n,]+/)
        .map((s) => s.trim().slice(0, 40))
        .filter(Boolean);
      if (parts.length === 0) return state;

      const merged = normalizeTagList([...state.form.sizes, ...parts]);
      return {
        form: {
          ...state.form,
          sizes: merged,
        },
        submitError: "",
      };
    }),

  removeSize: (sizeToRemove) =>
    set((state) => ({
      form: {
        ...state.form,
        sizes: state.form.sizes.filter((s) => s !== sizeToRemove),
      },
    })),

  addColor: (rawColor) =>
    set((state) => {
      const parts = String(rawColor || "")
        .split(/[\n,]+/)
        .map((c) => c.trim().slice(0, 40))
        .filter(Boolean);
      if (parts.length === 0) return state;

      const merged = normalizeTagList([...state.form.colors, ...parts]);
      return {
        form: {
          ...state.form,
          colors: merged,
        },
        submitError: "",
      };
    }),

  removeColor: (colorToRemove) =>
    set((state) => ({
      form: {
        ...state.form,
        colors: state.form.colors.filter((c) => c !== colorToRemove),
      },
    })),

  addImages: (urls) =>
    set((state) => {
      const list = Array.isArray(urls) ? urls : [urls];
      const nextImages = [...state.form.images];

      for (const raw of list) {
        const trimmed = typeof raw === "string" ? raw.trim() : "";
        if (!trimmed) continue;
        const alreadyExists = nextImages.some((img) => img.url === trimmed);
        if (!alreadyExists) {
          nextImages.push({
            id: `img_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
            url: trimmed,
          });
        }
      }

      if (nextImages.length === state.form.images.length) return state;

      const nextErrors = { ...state.errors };
      delete nextErrors.images;

      return {
        form: {
          ...state.form,
          images: nextImages,
        },
        errors: nextErrors,
        submitError: "",
      };
    }),

  removeImage: (id) =>
    set((state) => ({
      form: {
        ...state.form,
        images: state.form.images.filter((img) => img.id !== id),
      },
    })),

  setErrors: (errors) =>
    set({
      errors: errors && typeof errors === "object" ? errors : {},
    }),

  setIsSubmitting: (isSubmitting) =>
    set({
      isSubmitting: Boolean(isSubmitting),
    }),

  setSubmitError: (submitError) =>
    set({
      submitError: typeof submitError === "string" ? submitError : "",
    }),

  setCreatedProduct: (createdProduct) =>
    set({
      createdProduct: createdProduct || null,
    }),

  resetForm: () =>
    set({
      form: {
        ...INITIAL_PRODUCT_FORM,
        sizes: [],
        colors: [],
        images: [],
      },
      errors: {},
      isSubmitting: false,
      submitError: "",
      createdProduct: null,
    }),
}));