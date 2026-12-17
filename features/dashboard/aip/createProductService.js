// function cleanText(value, maxLen = 200) {
//   if (typeof value !== "string") return "";
//   return value.trim().slice(0, maxLen);
// }

// function parseNonNegativeFloat(value) {
//   if (value === "" || value === null || value === undefined) return null;
//   const num = Number(String(value).trim());
//   if (!Number.isFinite(num) || num < 0) return null;
//   return Number(num.toFixed(2));
// }

// function parseNonNegativeInt(value) {
//   if (value === "" || value === null || value === undefined) return null;
//   const trimmed = String(value).trim();
//   if (!/^\d+$/.test(trimmed)) return null;
//   const num = Number(trimmed);
//   if (!Number.isSafeInteger(num) || num < 0) return null;
//   return num;
// }

// function parseTagList(rawText, maxItems = 20, maxLen = 40) {
//   if (typeof rawText !== "string" || !rawText.trim()) return [];
//   const parts = rawText
//     .split(/[\n,]+/)
//     .map((item) => item.trim().slice(0, maxLen))
//     .filter(Boolean);
//   return Array.from(new Set(parts)).slice(0, maxItems);
// }

// function isSafeImageSrc(src) {
//   const trimmed = cleanText(src, 600);
//   if (!trimmed) return false;
//   if (trimmed.startsWith("/")) return true;
//   if (trimmed.startsWith("data:image/")) {
//     return /^data:image\/(png|jpe?g|webp|avif|gif);base64,/i.test(trimmed);
//   }
//   try {
//     const parsed = new URL(trimmed);
//     return parsed.protocol === "http:" || parsed.protocol === "https:";
//   } catch {
//     return false;
//   }
// }

// export function validateAndBuildProductPayload(rawForm) {
//   const errors = {};

//   const title = cleanText(rawForm?.title, 180);
//   const brand = cleanText(rawForm?.brand, 100);
//   const category = cleanText(rawForm?.category, 100).toLowerCase();
//   const unit = cleanText(rawForm?.unit, 60);
//   const weight = cleanText(rawForm?.weight, 40);
//   const description = cleanText(rawForm?.description, 1500);

//   const price = parseNonNegativeFloat(rawForm?.price);
//   const oldPriceRaw = parseNonNegativeFloat(rawForm?.oldPrice);
//   const discountRaw = parseNonNegativeInt(rawForm?.discount);
//   const ratingRaw = parseNonNegativeFloat(rawForm?.rating);
//   const reviewCountRaw = parseNonNegativeInt(rawForm?.reviewCount);
//   const stockRaw = parseNonNegativeInt(rawForm?.stock);

//   const onSale = Boolean(rawForm?.onSale);
//   const freeShipping = Boolean(rawForm?.freeShipping);
//   const isPopular = Boolean(rawForm?.isPopular);

//   const sizes = parseTagList(rawForm?.sizesInput);
//   const colors = parseTagList(rawForm?.colorsInput);

//   const rawImages = Array.isArray(rawForm?.images) ? rawForm.images : [];
//   const validImages = [];
//   let hasInvalidImage = false;

//   for (const img of rawImages) {
//     const src = typeof img === "string" ? img : img?.url;
//     if (!src) continue;
//     if (!isSafeImageSrc(src)) {
//       hasInvalidImage = true;
//     } else if (!validImages.includes(src.trim())) {
//       validImages.push(src.trim());
//     }
//   }

//   if (!title) {
//     errors.title = "Product title is required.";
//   }

//   if (!brand) {
//     errors.brand = "Brand name is required.";
//   }

//   if (!category) {
//     errors.category = "Category is required.";
//   }

//   if (price === null || price <= 0) {
//     errors.price = "Enter a valid price greater than 0.";
//   }

//   if (
//     rawForm?.oldPrice !== "" &&
//     rawForm?.oldPrice !== undefined &&
//     oldPriceRaw === null
//   ) {
//     errors.oldPrice = "Old price must be a non-negative number.";
//   } else if (
//     price !== null &&
//     oldPriceRaw !== null &&
//     oldPriceRaw > 0 &&
//     oldPriceRaw < price
//   ) {
//     errors.oldPrice = "Old price should be greater than or equal to current price.";
//   }

//   if (
//     rawForm?.discount !== "" &&
//     rawForm?.discount !== undefined &&
//     (discountRaw === null || discountRaw > 100)
//   ) {
//     errors.discount = "Discount must be between 0 and 100.";
//   }

//   if (
//     rawForm?.rating !== "" &&
//     rawForm?.rating !== undefined &&
//     (ratingRaw === null || ratingRaw > 5)
//   ) {
//     errors.rating = "Rating must be between 0.0 and 5.0.";
//   }

//   if (
//     rawForm?.reviewCount !== "" &&
//     rawForm?.reviewCount !== undefined &&
//     reviewCountRaw === null
//   ) {
//     errors.reviewCount = "Review count must be 0 or a positive integer.";
//   }

//   if (stockRaw === null) {
//     errors.stock = "Stock quantity is required (0 or more).";
//   }

//   if (hasInvalidImage) {
//     errors.images =
//       "One or more image URLs/paths are invalid. Use https://, http://, or /path.";
//   }

//   if (!description) {
//     errors.description = "Product description is required.";
//   }

//   // discount না দিলে oldPrice ও price থেকে স্বয়ংক্রিয়ভাবে হিসাব
//   let computedDiscount = discountRaw ?? 0;
//   if (
//     (rawForm?.discount === "" || rawForm?.discount === undefined) &&
//     price !== null &&
//     oldPriceRaw !== null &&
//     oldPriceRaw > price
//   ) {
//     computedDiscount = Math.round(((oldPriceRaw - price) / oldPriceRaw) * 100);
//   }

//   const payload = {
//     title,
//     brand,
//     category,
//     unit,
//     weight,
//     price: price ?? 0,
//     oldPrice: oldPriceRaw ?? 0,
//     discount: computedDiscount,
//     rating: ratingRaw ?? 0,
//     reviewCount: reviewCountRaw ?? 0,
//     stock: stockRaw ?? 0,
//     onSale,
//     freeShipping,
//     isPopular,
//     sizes,
//     colors,
//     images: validImages,
//     description,
//   };

//   return {
//     isValid: Object.keys(errors).length === 0,
//     errors,
//     payload,
//   };
// }

// /**
//  * ভবিষ্যতে রিয়েল DB (Prisma/SQL) বা API (/api/admin/products) কানেক্ট করতে চাইলে
//  * নিচের ফাংশনের ভেতরে আপনার আসল রিকোয়েস্টটি যুক্ত করবেন।
//  */
// async function persistProductToSource(payload) {
//   // Example for future API integration:
//   // const res = await fetch("/api/admin/products", {
//   //   method: "POST",
//   //   headers: { "Content-Type": "application/json" },
//   //   body: JSON.stringify(payload),
//   // });
//   // if (!res.ok) throw new Error("Failed to save product in database");
//   // return await res.json();

//   await new Promise((resolve) => setTimeout(resolve, 400));

//   return {
//     id: Date.now(),
//     ...payload,
//   };
// }

// export async function createProductFromForm(rawForm) {
//   const { isValid, errors, payload } = validateAndBuildProductPayload(rawForm);

//   if (!isValid) {
//     return {
//       ok: false,
//       errors,
//       message: "Please fix the highlighted fields before submitting.",
//       product: null,
//     };
//   }

//   const savedProduct = await persistProductToSource(payload);

//   return {
//     ok: true,
//     errors: {},
//     message: `"${savedProduct.title}" has been added successfully.`,
//     product: savedProduct,
//   };
// }
















// function cleanText(value, maxLen = 200) {
//   if (typeof value !== "string") return "";
//   return value.trim().slice(0, maxLen);
// }

// function parseNonNegativeFloat(value) {
//   if (value === "" || value === null || value === undefined) return null;
//   const num = Number(String(value).trim());
//   if (!Number.isFinite(num) || num < 0) return null;
//   return Number(num.toFixed(2));
// }

// function parseNonNegativeInt(value) {
//   if (value === "" || value === null || value === undefined) return null;
//   const trimmed = String(value).trim();
//   if (!/^\d+$/.test(trimmed)) return null;
//   const num = Number(trimmed);
//   if (!Number.isSafeInteger(num) || num < 0) return null;
//   return num;
// }

// function sanitizeArrayOfStrings(arr, maxItems = 30, maxLen = 40) {
//   if (!Array.isArray(arr)) return [];
//   const seen = new Set();
//   for (const item of arr) {
//     if (typeof item !== "string") continue;
//     const cleaned = item.trim().slice(0, maxLen);
//     if (cleaned) seen.add(cleaned);
//   }
//   return Array.from(seen).slice(0, maxItems);
// }

// function isSafeImageSrc(src) {
//   const trimmed = cleanText(src, 800);
//   if (!trimmed) return false;
//   if (trimmed.startsWith("/")) return true;
//   if (trimmed.startsWith("data:image/")) {
//     return /^data:image\/(png|jpe?g|webp|avif|gif);base64,/i.test(trimmed);
//   }
//   try {
//     const parsed = new URL(trimmed);
//     return parsed.protocol === "http:" || parsed.protocol === "https:";
//   } catch {
//     return false;
//   }
// }

// export function validateAndBuildProductPayload(rawForm) {
//   const errors = {};

//   const title = cleanText(rawForm?.title, 180);
//   const brand = cleanText(rawForm?.brand, 100);
//   const category = cleanText(rawForm?.category, 100).toLowerCase();
//   const unit = cleanText(rawForm?.unit, 60);
//   const weight = cleanText(rawForm?.weight, 40);
//   const description = cleanText(rawForm?.description, 1500); // Optional

//   const price = parseNonNegativeFloat(rawForm?.price);
//   const oldPriceRaw = parseNonNegativeFloat(rawForm?.oldPrice); // Optional
//   const discountRaw = parseNonNegativeInt(rawForm?.discount);
//   const ratingRaw = parseNonNegativeFloat(rawForm?.rating);
//   const reviewCountRaw = parseNonNegativeInt(rawForm?.reviewCount);
//   const stockRaw = parseNonNegativeInt(rawForm?.stock);

//   const onSale = Boolean(rawForm?.onSale);
//   const freeShipping = Boolean(rawForm?.freeShipping);
//   const isPopular = Boolean(rawForm?.isPopular);

//   // Optional sizes & colors: empty array [] when not applicable
//   const sizes = sanitizeArrayOfStrings(rawForm?.sizes);
//   const colors = sanitizeArrayOfStrings(rawForm?.colors);

//   const rawImages = Array.isArray(rawForm?.images) ? rawForm.images : [];
//   const validImages = [];
//   let hasInvalidImage = false;

//   for (const img of rawImages) {
//     const src = typeof img === "string" ? img : img?.url;
//     if (!src) continue;
//     if (!isSafeImageSrc(src)) {
//       hasInvalidImage = true;
//     } else if (!validImages.includes(src.trim())) {
//       validImages.push(src.trim());
//     }
//   }

//   if (!title) {
//     errors.title = "Product title is required.";
//   }

//   if (!brand) {
//     errors.brand = "Brand name is required.";
//   }

//   if (!category) {
//     errors.category = "Category is required.";
//   }

//   if (price === null || price <= 0) {
//     errors.price = "Enter a valid price greater than 0.";
//   }

//   // oldPrice is optional; only validate if user entered something
//   if (
//     rawForm?.oldPrice !== "" &&
//     rawForm?.oldPrice !== null &&
//     rawForm?.oldPrice !== undefined
//   ) {
//     if (oldPriceRaw === null) {
//       errors.oldPrice = "Old price must be a non-negative number.";
//     } else if (price !== null && oldPriceRaw > 0 && oldPriceRaw < price) {
//       errors.oldPrice =
//         "Old price should be greater than or equal to current price.";
//     }
//   }

//   if (
//     rawForm?.discount !== "" &&
//     rawForm?.discount !== null &&
//     rawForm?.discount !== undefined &&
//     (discountRaw === null || discountRaw > 100)
//   ) {
//     errors.discount = "Discount must be between 0 and 100.";
//   }

//   if (
//     rawForm?.rating !== "" &&
//     rawForm?.rating !== null &&
//     rawForm?.rating !== undefined &&
//     (ratingRaw === null || ratingRaw > 5)
//   ) {
//     errors.rating = "Rating must be between 0.0 and 5.0.";
//   }

//   if (
//     rawForm?.reviewCount !== "" &&
//     rawForm?.reviewCount !== null &&
//     rawForm?.reviewCount !== undefined &&
//     reviewCountRaw === null
//   ) {
//     errors.reviewCount = "Review count must be 0 or a positive integer.";
//   }

//   if (stockRaw === null) {
//     errors.stock = "Stock quantity is required (0 or more).";
//   }

//   if (hasInvalidImage) {
//     errors.images =
//       "One or more image URLs/paths are invalid. Use https://, http://, or /path.";
//   }

//   let computedDiscount = discountRaw ?? 0;
//   if (
//     (rawForm?.discount === "" ||
//       rawForm?.discount === null ||
//       rawForm?.discount === undefined) &&
//     price !== null &&
//     oldPriceRaw !== null &&
//     oldPriceRaw > price
//   ) {
//     computedDiscount = Math.round(((oldPriceRaw - price) / oldPriceRaw) * 100);
//   }

//   const payload = {
//     title,
//     brand,
//     category,
//     unit,
//     weight,
//     price: price ?? 0,
//     oldPrice: oldPriceRaw ?? null,
//     discount: computedDiscount,
//     rating: ratingRaw ?? 0,
//     reviewCount: reviewCountRaw ?? 0,
//     stock: stockRaw ?? 0,
//     onSale,
//     freeShipping,
//     isPopular,
//     sizes,
//     colors,
//     images: validImages,
//     description,
//   };

//   return {
//     isValid: Object.keys(errors).length === 0,
//     errors,
//     payload,
//   };
// }

// /**
//  * ভবিষ্যতে রিয়েল DB (Prisma/SQL) বা API (/api/admin/products) কানেক্ট করতে চাইলে
//  * নিচের ফাংশনের ভেতরে আপনার আসল রিকোয়েস্টটি যুক্ত করবেন।
//  */
// async function persistProductToSource(payload) {
//   // Example:
//   // const res = await fetch("/api/admin/products", {
//   //   method: "POST",
//   //   headers: { "Content-Type": "application/json" },
//   //   body: JSON.stringify(payload),
//   // });
//   // if (!res.ok) throw new Error("Failed to save product");
//   // return await res.json();

//   await new Promise((resolve) => setTimeout(resolve, 350));

//   return {
//     id: Date.now(),
//     ...payload,
//   };
// }

// export async function createProductFromForm(rawForm) {
//   const { isValid, errors, payload } = validateAndBuildProductPayload(rawForm);

//   if (!isValid) {
//     return {
//       ok: false,
//       errors,
//       message: "Please fix the highlighted fields before submitting.",
//       product: null,
//     };
//   }

//   const savedProduct = await persistProductToSource(payload);

//   return {
//     ok: true,
//     errors: {},
//     message: `"${savedProduct.title}" has been added successfully.`,
//     product: savedProduct,
//   };
// }







































































"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

function toNumber(val, fallback = 0) {
  if (val === "" || val === null || val === undefined) return fallback;
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
}

function toOptionalNumber(val) {
  if (val === "" || val === null || val === undefined) return null;
  const n = Number(val);
  return Number.isFinite(n) ? n : null;
}

function toStringArray(val) {
  if (!Array.isArray(val)) return [];
  return val.map((v) => String(v).trim()).filter(Boolean);
}

function toOptionalString(val) {
  if (typeof val !== "string") return null;
  const trimmed = val.trim();
  return trimmed ? trimmed : null;
}


export async function updateProductFromForm(productId, form) {
  const errors = {};

  const title = String(form?.title || "").trim();
  const brand = String(form?.brand || "").trim();
  const category = String(form?.category || "").trim();
  const price = toNumber(form?.price, NaN);
  const stock = toNumber(form?.stock, NaN);

  if (!title) errors.title = "Title is required";
  if (!brand) errors.brand = "Brand is required";
  if (!category) errors.category = "Category is required";
  if (!Number.isFinite(price) || price < 0) errors.price = "Valid price required";
  if (!Number.isFinite(stock) || stock < 0) errors.stock = "Valid stock required";

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors, message: "Please fix highlighted fields." };
  }

  const images = Array.isArray(form?.images)
    ? form.images
        .map((img) => (typeof img === "string" ? img : img?.url))
        .filter(Boolean)
    : [];

  const oldPrice = toOptionalNumber(form?.oldPrice);
  const discount = toNumber(form?.discount, 0);
  const rating = toNumber(form?.rating, 0);
  const reviewCount = Math.floor(toNumber(form?.reviewCount, 0));
  const status = stock === 0 ? "Out of Stock" : stock <= 15 ? "Low Stock" : "Active";

  try {
    const updated = await prisma.product.update({
      where: { id: Number(productId) },
      data: {
        title,
        brand,
        category,
        subCategory: toOptionalString(form?.subCategory),
        unit: toOptionalString(form?.unit),
        weight: toOptionalString(form?.weight),
        description: toOptionalString(form?.description),
        images,
        sizes: toStringArray(form?.sizes),
        colors: toStringArray(form?.colors),
        price,
        oldPrice,
        discount,
        rating,
        reviewCount,
        stock: Math.floor(stock),
        onSale: Boolean(form?.onSale),
        freeShipping: Boolean(form?.freeShipping),
        isPopular: Boolean(form?.isPopular),
        status,
      },
    });

    revalidatePath("/products");
    revalidatePath(`/products/${productId}`);
    revalidatePath("/dashboard");

    return {
      ok: true,
      message: "Product updated successfully",
      product: {
        id: updated.id,
        title: updated.title,
        price: updated.price,
        stock: updated.stock,
        sizes: updated.sizes || [],
        colors: updated.colors || [],
        images: updated.images || [],
      },
    };
  } catch (err) {
    console.error("updateProductFromForm error:", err);
    return {
      ok: false,
      errors: {},
      message: "Failed to update product.",
    };
  }
}

export async function createProductFromForm(form) {
  const errors = {};

  const title = String(form?.title || "").trim();
  const brand = String(form?.brand || "").trim();
  const category = String(form?.category || "").trim();
  const price = toNumber(form?.price, NaN);
  const stock = toNumber(form?.stock, NaN);

  if (!title) errors.title = "Title is required";
  if (!brand) errors.brand = "Brand is required";
  if (!category) errors.category = "Category is required";
  if (!Number.isFinite(price) || price < 0) errors.price = "Valid price required";
  if (!Number.isFinite(stock) || stock < 0) errors.stock = "Valid stock required";

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors, message: "Please fix highlighted fields." };
  }

  const images = Array.isArray(form?.images)
    ? form.images
        .map((img) => (typeof img === "string" ? img : img?.url))
        .filter(Boolean)
    : [];

  const oldPrice = toOptionalNumber(form?.oldPrice);
  const discount = toNumber(form?.discount, 0);
  const rating = toNumber(form?.rating, 0);
  const reviewCount = Math.floor(toNumber(form?.reviewCount, 0));

  const status =
    stock === 0 ? "Out of Stock" : stock <= 15 ? "Low Stock" : "Active";

  try {
    const created = await prisma.product.create({
      data: {
        sku: `SKU-${Date.now()}-${Math.floor(Math.random() * 9999)}`,
        title,                                           // ✅ name → title
        brand,
        category,
        subCategory: toOptionalString(form?.subCategory),
        unit: toOptionalString(form?.unit),
        weight: toOptionalString(form?.weight),
        description: toOptionalString(form?.description),
        images,
        sizes: toStringArray(form?.sizes),
        colors: toStringArray(form?.colors),
        price,
        oldPrice,                                        // ✅ compareAtPrice → oldPrice
        discount,                                        // ✅ discountPercent → discount
        rating,
        reviewCount,
        stock: Math.floor(stock),
        onSale: Boolean(form?.onSale),
        freeShipping: Boolean(form?.freeShipping),
        isPopular: Boolean(form?.isPopular),
        status,
      },
    });

    revalidatePath("/products");
    revalidatePath("/dashboard");
    revalidatePath("/");

    return {
      ok: true,
      message: "Product created successfully",
      product: {
        id: created.id,
        title: created.title,                            // ✅ created.name → created.title
        price: created.price,
        stock: created.stock,
        sizes: created.sizes || [],
        colors: created.colors || [],
        images: created.images || [],
      },
    };
  } catch (err) {
    console.error("createProductFromForm error:", err);
    return {
      ok: false,
      errors: {},
      message: "Failed to save product to database.",
    };
  }
}