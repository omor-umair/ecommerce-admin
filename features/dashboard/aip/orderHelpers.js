const VALID_ORDER_STATUSES = new Set([
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
]);

function cleanText(val, maxLen = 180) {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}

function parseNonNegativeFloat(val, fallback = 0) {
  const num = Number(val);
  if (!Number.isFinite(num) || num < 0) return fallback;
  return Number(num.toFixed(2));
}

function parseNonNegativeInt(val, fallback = 0) {
  const num = Number(val);
  if (!Number.isSafeInteger(num) || num < 0) return fallback;
  return num;
}

export function sanitizeOrderRecord(item, index = 0) {
  const status = VALID_ORDER_STATUSES.has(item?.status)
    ? item.status
    : "Pending";

  return {
    id: cleanText(String(item?.id || `ORD-${index + 1}`), 40),
    customerName: cleanText(item?.customerName, 120) || "Guest Customer",
    customerEmail: cleanText(item?.customerEmail, 160),
    itemsCount: parseNonNegativeInt(item?.itemsCount, 1),
    totalAmount: parseNonNegativeFloat(item?.totalAmount, 0),
    paymentStatus: cleanText(item?.paymentStatus, 40) || "Pending",
    status,
    createdAt:
      item?.createdAt instanceof Date
        ? item.createdAt.toISOString()
        : typeof item?.createdAt === "string" && item.createdAt.trim()
        ? item.createdAt.trim()
        : new Date().toISOString(),
  };
}

export function validateAndBuildOrderPayload(rawForm) {
  const errors = {};

  const customerName = cleanText(rawForm?.customerName, 120);
  const customerEmail = cleanText(rawForm?.customerEmail, 160);
  const itemsCount = parseNonNegativeInt(rawForm?.itemsCount, 1);
  const totalAmount = parseNonNegativeFloat(rawForm?.totalAmount, 0);
  const paymentStatus = cleanText(rawForm?.paymentStatus, 40) || "Pending";
  const status = VALID_ORDER_STATUSES.has(rawForm?.status)
    ? rawForm.status
    : "Pending";

  if (!customerName) errors.customerName = "Customer name is required.";
  if (itemsCount < 1) errors.itemsCount = "At least 1 item required.";
  if (totalAmount < 0) errors.totalAmount = "Total amount cannot be negative.";

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    payload: {
      customerName,
      customerEmail,
      itemsCount,
      totalAmount,
      paymentStatus,
      status,
    },
  };
}