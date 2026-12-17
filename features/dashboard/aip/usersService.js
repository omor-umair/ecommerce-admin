import "server-only";
import rawUserList from "@/features/dashboard/data/userList.json";

function getSafeAvatarUrl(url) {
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
  if (typeof id !== "string") return `usr-${index + 1}`;
  const clean = id.trim().replace(/[^a-zA-Z0-9_-]/g, "");
  return clean || `usr-${index + 1}`;
}

function toIsoDateOnly(dateStr) {
  if (typeof dateStr !== "string" || !dateStr.trim()) return "";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 10);
}

function sanitizeUserItem(item, index) {
  const safeId = getSafeId(item?.id, index);

  const name =
    typeof item?.name === "string" && item.name.trim()
      ? item.name.trim().slice(0, 100)
      : "Unnamed User";

  const email =
    typeof item?.email === "string" ? item.email.trim().slice(0, 120) : "";

  const phone =
    typeof item?.phone === "string" ? item.phone.trim().slice(0, 30) : "";

  const role =
    typeof item?.role === "string" && item.role.trim()
      ? item.role.trim().slice(0, 40)
      : "Customer";

  const status =
    typeof item?.status === "string" && item.status.trim()
      ? item.status.trim().slice(0, 30)
      : "Active";

  const rawOrders = Number(item?.ordersCount);
  const ordersCount =
    Number.isFinite(rawOrders) && rawOrders >= 0 ? Math.floor(rawOrders) : 0;

  const createdAt =
    typeof item?.createdAt === "string" &&
    !Number.isNaN(new Date(item.createdAt).getTime())
      ? new Date(item.createdAt).toISOString()
      : "";

  return {
    id: safeId,
    name,
    email,
    phone,
    avatarUrl: getSafeAvatarUrl(item?.avatarUrl),
    role,
    status,
    ordersCount,
    createdAt,
    createdDate: toIsoDateOnly(createdAt),
  };
}

async function fetchRawUserList() {
  if (Array.isArray(rawUserList)) {
    return rawUserList;
  }
  if (Array.isArray(rawUserList?.users)) {
    return rawUserList.users;
  }
  if (Array.isArray(rawUserList?.data)) {
    return rawUserList.data;
  }
  return [];
}

export async function getUsersForDashboard() {
  const rawItems = await fetchRawUserList();
  const users = rawItems.map((item, idx) => sanitizeUserItem(item, idx));

  const roles = Array.from(
    new Set(users.map((u) => u.role).filter(Boolean))
  ).sort((a, b) => a.localeCompare(b));

  const statuses = Array.from(
    new Set(users.map((u) => u.status).filter(Boolean))
  );

  const ordersList = users.map((u) => u.ordersCount);
  const minAvailableOrders = ordersList.length > 0 ? Math.min(...ordersList) : 0;
  const maxAvailableOrders = ordersList.length > 0 ? Math.max(...ordersList) : 0;

  const dates = users.map((u) => u.createdDate).filter(Boolean).sort();
  const minAvailableDate = dates[0] || "";
  const maxAvailableDate = dates[dates.length - 1] || "";

  const availableColumns = [
    { key: "user", label: "User", required: true },
    ...(roles.length > 0 ? [{ key: "role", label: "Role", required: false }] : []),
    { key: "phone", label: "Phone No", required: false },
    { key: "orders", label: "Orders", required: false },
    ...(statuses.length > 0
      ? [{ key: "status", label: "Status", required: false }]
      : []),
    ...(dates.length > 0
      ? [{ key: "createdAt", label: "Created Date", required: false }]
      : []),
  ];

  return {
    users,
    filterMeta: {
      roles,
      statuses,
      minAvailableOrders,
      maxAvailableOrders,
      minAvailableDate,
      maxAvailableDate,
      availableColumns,
    },
  };
}