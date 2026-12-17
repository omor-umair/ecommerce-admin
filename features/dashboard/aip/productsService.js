import "server-only";
import { unstable_noStore as noStore } from "next/cache";
import { prisma } from "@/lib/prisma";

function getSafeImageUrl(url) {
  if (typeof url !== "string") return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch {
    return null;
  }

  return null;
}

function getSafeId(id, index) {
  const strId = id !== null && id !== undefined ? String(id) : "";
  if (!strId) return `prd-${index + 1}`;
  const clean = strId.trim().replace(/[^a-zA-Z0-9_-]/g, "");
  return clean || `prd-${index + 1}`;
}

function toIsoDateOnly(dateVal) {
  if (!dateVal) return "";
  const d = dateVal instanceof Date ? dateVal : new Date(String(dateVal));
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 10);
}

function toIsoStringSafe(dateVal) {
  if (!dateVal) return "";
  const d = dateVal instanceof Date ? dateVal : new Date(String(dateVal));
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString();
}

function deriveStatusFromRecord(item, stock) {
  if (typeof item?.status === "string" && item.status.trim()) {
    return item.status.trim().slice(0, 30);
  }
  if (stock === 0) return "Out of Stock";
  if (stock <= 15) return "Low Stock";
  return "Active";
}

function sanitizeProductItem(item, index) {
  const safeId = getSafeId(item?.id, index);

  const rawPrice = Number(item?.price);
  const price = Number.isFinite(rawPrice) && rawPrice >= 0 ? rawPrice : 0;

  // ✅ oldPrice (fallback: compareAtPrice)
  const rawOld = Number(item?.oldPrice ?? item?.compareAtPrice);
  const oldPrice =
    Number.isFinite(rawOld) && rawOld > price ? rawOld : null;

  // ✅ discount (fallback: discountPercent)
  const rawDiscount = Number(item?.discount ?? item?.discountPercent);
  const discount =
    Number.isFinite(rawDiscount) && rawDiscount > 0
      ? Math.min(100, Math.round(rawDiscount))
      : oldPrice && oldPrice > 0
      ? Math.round(((oldPrice - price) / oldPrice) * 100)
      : 0;

  const rawSales = Number(item?.salesCount);
  const salesCount =
    Number.isFinite(rawSales) && rawSales >= 0 ? Math.floor(rawSales) : 0;

  const rawStock = Number(item?.stock);
  const stock =
    Number.isFinite(rawStock) && rawStock >= 0 ? Math.floor(rawStock) : 0;

  const rawRating = Number(item?.rating);
  const rating = Number.isFinite(rawRating)
    ? Math.min(5, Math.max(0, Number(rawRating.toFixed(1))))
    : 0;

  const rawReviewCount = Number(item?.reviewCount);
  const reviewCount =
    Number.isFinite(rawReviewCount) && rawReviewCount >= 0
      ? Math.floor(rawReviewCount)
      : 0;

  const safeImages = Array.isArray(item?.images)
    ? item.images.map(getSafeImageUrl).filter(Boolean)
    : item?.imageUrl
    ? [getSafeImageUrl(item.imageUrl)].filter(Boolean)
    : [];

  const sizes = Array.isArray(item?.sizes)
    ? item.sizes.map((s) => String(s).trim()).filter(Boolean)
    : [];
  const colors = Array.isArray(item?.colors)
    ? item.colors.map((c) => String(c).trim()).filter(Boolean)
    : [];

  const createdAt = toIsoStringSafe(item?.createdAt);
  const updatedAt = toIsoStringSafe(item?.updatedAt);
  const status = deriveStatusFromRecord(item, stock);

  const rawTitle =
    typeof item?.title === "string" && item.title.trim()
      ? item.title.trim()
      : typeof item?.name === "string" && item.name.trim()
      ? item.name.trim()
      : "";

  return {
    id: safeId,
    sku: typeof item?.sku === "string" ? item.sku.trim().slice(0, 40) : "",
    // ✅ title + name (backward compat)
    title: rawTitle.slice(0, 140) || "Untitled Product",
    name: rawTitle.slice(0, 140) || "Untitled Product",
    brand: typeof item?.brand === "string" ? item.brand.trim().slice(0, 60) : "",
    category:
      typeof item?.category === "string" && item.category.trim()
        ? item.category.trim().slice(0, 60)
        : "",
    subCategory:
      typeof item?.subCategory === "string"
        ? item.subCategory.trim().slice(0, 60)
        : "",
    unit: typeof item?.unit === "string" ? item.unit.trim().slice(0, 40) : "",
    weight: typeof item?.weight === "string" ? item.weight.trim().slice(0, 40) : "",
    description:
      typeof item?.description === "string"
        ? item.description.trim().slice(0, 500)
        : "",
    images: safeImages,
    imageUrl: safeImages[0] || null,
    sizes,
    colors,
    price,
    // ✅ oldPrice + compareAtPrice (backward compat)
    oldPrice,
    compareAtPrice: oldPrice,
    // ✅ discount + discountPercent (backward compat)
    discount,
    discountPercent: discount,
    salesCount,
    stock,
    rating,
    reviewCount,
    onSale: Boolean(item?.onSale),
    freeShipping: Boolean(item?.freeShipping),
    isPopular: Boolean(item?.isPopular),
    status,
    createdAt,
    createdDate: toIsoDateOnly(createdAt),
    updatedAt,
  };
}

async function fetchRawProductList() {
  const shopBaseUrl = process.env.SHOP_API_URL?.trim();

  if (shopBaseUrl) {
    const cleanBase = shopBaseUrl.replace(/\/+$/, "");
    const res = await fetch(`${cleanBase}/api/products`, { cache: "no-store" });
    if (res.ok) {
      const json = await res.json();
      const items = Array.isArray(json)
        ? json
        : Array.isArray(json?.products)
        ? json.products
        : Array.isArray(json?.data)
        ? json.data
        : [];
      const currency = json?.meta?.currency || json?.currency || "BDT";
      return { currency, items };
    }
  }

  const rows = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  return {
    currency: "BDT",
    items: Array.isArray(rows) ? rows : [],
  };
}

export async function getProductById(productId) {
  noStore();

  try {
    const idNum = Number(productId);
    const row = await prisma.product.findUnique({
      where: Number.isFinite(idNum) ? { id: idNum } : { sku: String(productId) },
    });
    if (!row) return null;
    return sanitizeProductItem(row, 0);
  } catch (err) {
    console.error("getProductById error:", err);
    return null;
  }
}

// features/dashboard/aip/productsService.js
export async function deleteProductById(productId) {
  "use server";
  try {
    await prisma.product.delete({
      where: { id: Number(productId) },
    });
    revalidatePath("/products");
    revalidatePath("/dashboard");
    return { ok: true, id: productId };
  } catch (err) {
    console.error("deleteProductById error:", err);
    return { ok: false, message: "Failed to delete product." };
  }
}

export async function getProductsForDashboard() {
  noStore();

  const { currency: rawCurrency, items } = await fetchRawProductList();

  const currency =
    typeof rawCurrency === "string" && /^[A-Z]{3}$/.test(rawCurrency)
      ? rawCurrency
      : "BDT";

  const products = items.map((item, idx) => sanitizeProductItem(item, idx));

  const categories = Array.from(
    new Set(products.map((p) => p.category).filter(Boolean))
  ).sort((a, b) => a.localeCompare(b));

  const subCategories = Array.from(
    new Set(products.map((p) => p.subCategory).filter(Boolean))
  ).sort((a, b) => a.localeCompare(b));

  const brands = Array.from(
    new Set(products.map((p) => p.brand).filter(Boolean))
  ).sort((a, b) => a.localeCompare(b));

  const statuses = Array.from(
    new Set(products.map((p) => p.status).filter(Boolean))
  );

  const prices = products.map((p) => p.price);
  const minAvailablePrice = prices.length > 0 ? Math.min(...prices) : 0;
  const maxAvailablePrice = prices.length > 0 ? Math.max(...prices) : 0;

  const salesList = products.map((p) => p.salesCount);
  const minAvailableSales = salesList.length > 0 ? Math.min(...salesList) : 0;
  const maxAvailableSales = salesList.length > 0 ? Math.max(...salesList) : 0;

  const stockList = products.map((p) => p.stock);
  const minAvailableStock = stockList.length > 0 ? Math.min(...stockList) : 0;
  const maxAvailableStock = stockList.length > 0 ? Math.max(...stockList) : 0;

  const ratingList = products.map((p) => p.rating);
  const minAvailableRating = ratingList.length > 0 ? Math.min(...ratingList) : 0;
  const maxAvailableRating =
    ratingList.length > 0 ? Math.max(...ratingList) : 5;

  const dates = products.map((p) => p.createdDate).filter(Boolean).sort();
  const minAvailableDate = dates[0] || "";
  const maxAvailableDate = dates[dates.length - 1] || "";

  const availableColumns = [
    { key: "product", label: "Product", required: true },
    ...(categories.length > 0
      ? [{ key: "category", label: "Category", required: false }]
      : []),
    ...(subCategories.length > 0
      ? [{ key: "subCategory", label: "Sub Category", required: false }]
      : []),
    ...(brands.length > 0
      ? [{ key: "brand", label: "Brand", required: false }]
      : []),
    { key: "price", label: "Price", required: false },
    { key: "sales", label: "Sales", required: false },
    { key: "stock", label: "Stock", required: false },
    { key: "rating", label: "Rating", required: false },
    ...(statuses.length > 0
      ? [{ key: "status", label: "Status", required: false }]
      : []),
    ...(dates.length > 0
      ? [{ key: "createdAt", label: "Created Date", required: false }]
      : []),
  ];

  return {
    currency,
    products,
    filterMeta: {
      categories,
      subCategories,
      brands,
      statuses,
      minAvailablePrice,
      maxAvailablePrice,
      minAvailableSales,
      maxAvailableSales,
      minAvailableStock,
      maxAvailableStock,
      minAvailableRating,
      maxAvailableRating,
      minAvailableDate,
      maxAvailableDate,
      availableColumns,
    },
  };
}