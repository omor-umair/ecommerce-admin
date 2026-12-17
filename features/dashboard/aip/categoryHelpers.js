const VALID_STATUSES = new Set(["Active", "Inactive"]);

export function cleanText(value, maxLen = 160) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export function generateSlug(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 120);
}

export function parseNonNegativeInt(value, fallback = 0) {
  if (value === "" || value === null || value === undefined) return fallback;
  const trimmed = String(value).trim();
  if (!/^\d+$/.test(trimmed)) return null;
  const num = Number(trimmed);
  if (!Number.isSafeInteger(num) || num < 0) return null;
  return num;
}

export function isSafeImageSrc(src) {
  const trimmed = cleanText(src, 800);
  if (!trimmed) return true;
  if (trimmed.startsWith("/")) return true;
  if (trimmed.startsWith("data:image/")) {
    return /^data:image\/(png|jpe?g|webp|avif|gif);base64,/i.test(trimmed);
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function sanitizeCategoryRecord(item, index = 0) {
  const name = cleanText(item?.name, 120) || `Category ${index + 1}`;
  const slug = generateSlug(item?.slug || name) || `category-${index + 1}`;
  const status = VALID_STATUSES.has(item?.status) ? item.status : "Active";
  const image = isSafeImageSrc(item?.image) ? cleanText(item?.image, 800) : "";

  return {
    id: item?.id ?? `cat_${index + 1}`,
    name,
    slug,
    description: cleanText(item?.description, 500),
    image,
    status,
    isFeatured: Boolean(item?.isFeatured),
    sortOrder: parseNonNegativeInt(item?.sortOrder, index + 1) ?? index + 1,
    productCount: parseNonNegativeInt(item?.productCount, 0) ?? 0,
    createdAt:
      item?.createdAt instanceof Date
        ? item.createdAt.toISOString()
        : typeof item?.createdAt === "string" && item.createdAt.trim()
        ? item.createdAt.trim()
        : new Date().toISOString(),
  };
}

export function validateAndBuildCategoryPayload(rawForm) {
  const errors = {};

  const name = cleanText(rawForm?.name, 120);
  const rawSlug = cleanText(rawForm?.slug, 120);
  const slug = generateSlug(rawSlug || name);
  const description = cleanText(rawForm?.description, 500);
  const image = cleanText(rawForm?.image, 800);
  const status = VALID_STATUSES.has(rawForm?.status) ? rawForm.status : "Active";
  const isFeatured = Boolean(rawForm?.isFeatured);
  const sortOrder = parseNonNegativeInt(rawForm?.sortOrder, 1);

  if (!name) {
    errors.name = "Category name is required.";
  } else if (name.length < 2) {
    errors.name = "Category name must be at least 2 characters.";
  }

  if (!slug) {
    errors.slug = "Valid slug is required (e.g., fruits-vegetables).";
  }

  if (!isSafeImageSrc(image)) {
    errors.image =
      "Use a valid image URL (https://...), relative path (/...), or uploaded image.";
  }

  if (sortOrder === null) {
    errors.sortOrder = "Sort order must be 0 or a positive integer.";
  }

  const payload = {
    name,
    slug,
    description,
    image,
    status,
    isFeatured,
    sortOrder: sortOrder ?? 1,
    productCount: 0,
  };

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    payload,
  };
}