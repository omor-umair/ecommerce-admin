// import overviewData from "@/features/dashboard/data/adminOverview.json";

// // ✅ Server Component থেকে কল হবে, তাই কোনো ব্রাউজার API ব্যবহার করা যাবে না
// export async function fetchDashboardStats() {
//   try {
//     // ভবিষ্যতে ডেটাবেস থেকে আনতে চাইলে:
//     // const res = await fetch('http://localhost:3000/api/dashboard');
//     // if (!res.ok) throw new Error('Failed to fetch');
//     // return await res.json();

//     // আপাতত JSON ডেটা সরাসরি রিটার্ন
//     if (!overviewData || !Array.isArray(overviewData.metrics)) {
//       throw new Error("Invalid data format");
//     }
//     return overviewData.metrics;
//   } catch (error) {
//     console.error("[DashboardService]", error.message);
//     return [];
//   }
// }





// import "server-only";
// import { prisma } from "@/lib/prisma";

// const ALLOWED_KEYS = [
//   "revenue",
//   "orders",
//   "pending_orders",
//   "users",
//   "products",
//   "categories",
// ];

// function isSafeInternalLink(href) {
//   if (typeof href !== "string") return null;
//   const url = href.trim();
//   if (!url.startsWith("/") || url.startsWith("//")) return null;
//   return url;
// }

// function cleanStatItem(item, index) {
//   const key = ALLOWED_KEYS.includes(item?.key) ? item.key : "orders";
//   const value = Number.isFinite(Number(item?.value)) ? Number(item.value) : 0;
//   const changePercent = Number.isFinite(Number(item?.changePercent))
//     ? Number(item.changePercent)
//     : 0;

//   return {
//     id: item?.id || `stat-${index}`,
//     key,
//     title: typeof item?.title === "string" ? item.title : "Stat",
//     value,
//     format: item?.format === "currency" ? "currency" : "number",
//     changePercent,
//     hint: typeof item?.hint === "string" ? item.hint : "",
//     href: isSafeInternalLink(item?.href),
//   };
// }

// export async function getDashboardStats() {
//   const meta = await prisma.dashboardMeta.findUnique({
//     where: { id: "default" },
//     include: {
//       stats: {
//         orderBy: { sortOrder: "asc" },
//       },
//     },
//   });

//   const period = meta?.period || "Last 30 days";
//   const currency = meta?.currency || "BDT";

//   const stats = Array.isArray(meta?.stats)
//     ? meta.stats.map((item, index) => cleanStatItem(item, index))
//     : [];

//   return {
//     period,
//     currency,
//     stats,
//   };
// }
























// features/dashboard/aip/dashboardService.js
import "server-only";
import { prisma } from "@/lib/prisma";

export async function getDashboardStats() {
  const meta = await prisma.dashboardMeta.findUnique({
    where: { id: "default" },
    include: {
      stats: { orderBy: { sortOrder: "asc" } },
    },
  });

  const monthlyMetrics = await prisma.monthlyMetric.findMany({
    orderBy: { monthKey: "asc" },
  });

  return {
    period: meta?.period || "Last 30 days",
    currency: meta?.currency || "USD",
    stats: meta?.stats || [],
    monthlyMetrics,
  };
}