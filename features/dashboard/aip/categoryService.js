// import rawCategories from "@/features/dashboard/data/categoriesDummy.json";

// const VALID_STATUSES = new Set(["Active", "Inactive"]);

// function cleanText(value, maxLen = 160) {
//   if (typeof value !== "string") return "";
//   return value.trim().slice(0, maxLen);
// }

// export function generateSlug(text) {
//   return String(text || "")
//     .toLowerCase()
//     .trim()
//     .replace(/[^a-z0-9\s-]/g, "")
//     .replace(/\s+/g, "-")
//     .replace(/-+/g, "-")
//     .replace(/^-|-$/g, "")
//     .slice(0, 120);
// }

// function parseNonNegativeInt(value, fallback = 0) {
//   if (value === "" || value === null || value === undefined) return fallback;
//   const trimmed = String(value).trim();
//   if (!/^\d+$/.test(trimmed)) return null;
//   const num = Number(trimmed);
//   if (!Number.isSafeInteger(num) || num < 0) return null;
//   return num;
// }

// function isSafeImageSrc(src) {
//   const trimmed = cleanText(src, 800);
//   if (!trimmed) return true; // optional image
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

// export function sanitizeCategoryRecord(item, index = 0) {
//   const name = cleanText(item?.name, 120) || `Category ${index + 1}`;
//   const slug = generateSlug(item?.slug || name) || `category-${index + 1}`;
//   const status = VALID_STATUSES.has(item?.status) ? item.status : "Active";
//   const image = isSafeImageSrc(item?.image) ? cleanText(item?.image, 800) : "";

//   return {
//     id: item?.id ?? `cat_${index + 1}`,
//     name,
//     slug,
//     description: cleanText(item?.description, 500),
//     image,
//     status,
//     isFeatured: Boolean(item?.isFeatured),
//     sortOrder: parseNonNegativeInt(item?.sortOrder, index + 1) ?? index + 1,
//     productCount: parseNonNegativeInt(item?.productCount, 0) ?? 0,
//     createdAt:
//       typeof item?.createdAt === "string" && item.createdAt.trim()
//         ? item.createdAt.trim()
//         : new Date().toISOString(),
//   };
// }

// export function validateAndBuildCategoryPayload(rawForm) {
//   const errors = {};

//   const name = cleanText(rawForm?.name, 120);
//   const rawSlug = cleanText(rawForm?.slug, 120);
//   const slug = generateSlug(rawSlug || name);
//   const description = cleanText(rawForm?.description, 500);
//   const image = cleanText(rawForm?.image, 800);
//   const status = VALID_STATUSES.has(rawForm?.status) ? rawForm.status : "Active";
//   const isFeatured = Boolean(rawForm?.isFeatured);
//   const sortOrder = parseNonNegativeInt(rawForm?.sortOrder, 1);

//   if (!name) {
//     errors.name = "Category name is required.";
//   } else if (name.length < 2) {
//     errors.name = "Category name must be at least 2 characters.";
//   }

//   if (!slug) {
//     errors.slug = "Valid slug is required (e.g., fruits-vegetables).";
//   }

//   if (!isSafeImageSrc(image)) {
//     errors.image =
//       "Use a valid image URL (https://...), relative path (/...), or uploaded image.";
//   }

//   if (sortOrder === null) {
//     errors.sortOrder = "Sort order must be 0 or a positive integer.";
//   }

//   const payload = {
//     name,
//     slug,
//     description,
//     image,
//     status,
//     isFeatured,
//     sortOrder: sortOrder ?? 1,
//     productCount: 0,
//   };

//   return {
//     isValid: Object.keys(errors).length === 0,
//     errors,
//     payload,
//   };
// }

// // --- DB / API Swap Hooks ---

// async function getCategoriesFromSource() {
//   // ভবিষ্যতে রিয়েল API বা DB বসালে:
//   // const res = await fetch("/api/admin/categories", { cache: "no-store" });
//   // return await res.json();
//   return Array.isArray(rawCategories) ? rawCategories : [];
// }

// async function insertCategoryToSource(payload) {
//   // ভবিষ্যতে রিয়েল API বা DB বসালে:
//   // const res = await fetch("/api/admin/categories", {
//   //   method: "POST",
//   //   headers: { "Content-Type": "application/json" },
//   //   body: JSON.stringify(payload),
//   // });
//   // if (!res.ok) throw new Error("Failed to create category");
//   // return await res.json();

//   await new Promise((resolve) => setTimeout(resolve, 300));
//   return {
//     id: Date.now(),
//     ...payload,
//     createdAt: new Date().toISOString(),
//   };
// }

// async function deleteCategoryFromSource(categoryId) {
//   // ভবিষ্যতে রিয়েল API বা DB বসালে:
//   // const res = await fetch(`/api/admin/categories/${categoryId}`, { method: "DELETE" });
//   // if (!res.ok) throw new Error("Failed to delete category");
//   await new Promise((resolve) => setTimeout(resolve, 200));
//   return { deletedId: categoryId };
// }

// export async function fetchAllCategories() {
//   const list = await getCategoriesFromSource();
//   return list
//     .map((item, idx) => sanitizeCategoryRecord(item, idx))
//     .sort((a, b) => a.sortOrder - b.sortOrder);
// }

// export async function createCategoryRecord(rawForm) {
//   const { isValid, errors, payload } = validateAndBuildCategoryPayload(rawForm);

//   if (!isValid) {
//     return {
//       ok: false,
//       errors,
//       message: "Please fix the highlighted fields before saving.",
//       category: null,
//     };
//   }

//   const saved = await insertCategoryToSource(payload);
//   const sanitized = sanitizeCategoryRecord(saved, 0);

//   return {
//     ok: true,
//     errors: {},
//     message: `Category "${sanitized.name}" has been created.`,
//     category: sanitized,
//   };
// }

// export async function removeCategoryRecord(categoryId) {
//   await deleteCategoryFromSource(categoryId);
//   return { ok: true, id: categoryId };
// }

// async function updateCategoryInSource(categoryId, payload) {
//   // ভবিষ্যতে রিয়েল API বা DB বসালে:
//   // const res = await fetch(`/api/admin/categories/${categoryId}`, {
//   //   method: "PATCH",
//   //   headers: { "Content-Type": "application/json" },
//   //   body: JSON.stringify(payload),
//   // });
//   // if (!res.ok) throw new Error("Failed to update category");
//   // return await res.json();

//   await new Promise((resolve) => setTimeout(resolve, 300));
//   return {
//     id: categoryId,
//     ...payload,
//   };
// }

// export async function fetchCategoryById(categoryId) {
//   const all = await fetchAllCategories();
//   const target = all.find((c) => String(c.id) === String(categoryId));
//   return target || null;
// }

// export async function updateCategoryRecord(categoryId, rawForm) {
//   const { isValid, errors, payload } = validateAndBuildCategoryPayload(rawForm);

//   if (!isValid) {
//     return {
//       ok: false,
//       errors,
//       message: "Please fix the highlighted fields before updating.",
//       category: null,
//     };
//   }

//   const updated = await updateCategoryInSource(categoryId, payload);
//   const sanitized = sanitizeCategoryRecord(updated, 0);

//   return {
//     ok: true,
//     errors: {},
//     message: `Category "${sanitized.name}" has been updated.`,
//     category: sanitized,
//   };
// }



















































"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import {
  sanitizeCategoryRecord,
  validateAndBuildCategoryPayload,
} from "./categoryHelpers";

export async function fetchAllCategories() {
  const rows = await prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
  });
  return rows.map((item, idx) => sanitizeCategoryRecord(item, idx));
}

export async function fetchCategoryById(categoryId) {
  const row = await prisma.category.findUnique({
    where: { id: Number(categoryId) },
  });
  return row ? sanitizeCategoryRecord(row, 0) : null;
}

export async function createCategoryRecord(rawForm) {
  const { isValid, errors, payload } = validateAndBuildCategoryPayload(rawForm);

  if (!isValid) {
    return {
      ok: false,
      errors,
      message: "Please fix the highlighted fields before saving.",
      category: null,
    };
  }

  try {
    const created = await prisma.category.create({
      data: {
        name: payload.name,
        slug: payload.slug,
        description: payload.description,
        image: payload.image,
        status: payload.status,
        isFeatured: payload.isFeatured,
        sortOrder: payload.sortOrder,
        productCount: payload.productCount,
      },
    });
    const sanitized = sanitizeCategoryRecord(created, 0);
    revalidatePath("/category");
    revalidatePath("/dashboard");
    return {
      ok: true,
      errors: {},
      message: `Category "${sanitized.name}" has been created.`,
      category: sanitized,
    };
  } catch (err) {
    if (err?.code === "P2002") {
      return {
        ok: false,
        errors: { slug: "This slug already exists." },
        message: "Slug must be unique.",
        category: null,
      };
    }
    return {
      ok: false,
      errors: {},
      message: "Could not create category. Please try again.",
      category: null,
    };
  }
}

export async function updateCategoryRecord(categoryId, rawForm) {
  const { isValid, errors, payload } = validateAndBuildCategoryPayload(rawForm);

  if (!isValid) {
    return {
      ok: false,
      errors,
      message: "Please fix the highlighted fields before updating.",
      category: null,
    };
  }

  try {
    const updated = await prisma.category.update({
      where: { id: Number(categoryId) },
      data: {
        name: payload.name,
        slug: payload.slug,
        description: payload.description,
        image: payload.image,
        status: payload.status,
        isFeatured: payload.isFeatured,
        sortOrder: payload.sortOrder,
      },
    });
    const sanitized = sanitizeCategoryRecord(updated, 0);
    revalidatePath("/category");
    revalidatePath("/dashboard");
    return {
      ok: true,
      errors: {},
      message: `Category "${sanitized.name}" has been updated.`,
      category: sanitized,
    };
  } catch (err) {
    return {
      ok: false,
      errors: {},
      message: "Could not update category.",
      category: null,
    };
  }
}

export async function removeCategoryRecord(categoryId) {
  await prisma.category.delete({
    where: { id: Number(categoryId) },
  });
  revalidatePath("/category");
  revalidatePath("/dashboard");
  return { ok: true, id: categoryId };
}