import "server-only";
import { prisma } from "@/lib/prisma";

const DEFAULT_MONTH_LABELS = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

function sanitizeNonNegativeInt(value, fallback = 0) {
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) return fallback;
  return Math.round(num);
}

function sanitizePoint(item, index) {
  const fallbackLabel =
    DEFAULT_MONTH_LABELS[index % DEFAULT_MONTH_LABELS.length] || `M${index + 1}`;

  const rawLabel =
    typeof item?.label === "string" && item.label.trim()
      ? item.label.trim().toUpperCase().slice(0, 12)
      : fallbackLabel;

  const rawKey =
    typeof item?.monthKey === "string" && item.monthKey.trim()
      ? item.monthKey.trim().slice(0, 24)
      : `point-${index + 1}`;

  const sales = sanitizeNonNegativeInt(
    item?.sales ?? item?.totalSales ?? item?.revenue,
    0
  );
  const users = sanitizeNonNegativeInt(
    item?.users ?? item?.totalUsers ?? item?.customers,
    0
  );

  return {
    id: `${rawKey}-${index}`,
    monthKey: rawKey,
    label: rawLabel,
    sales,
    users,
  };
}

async function fetchMonthlySeriesSource() {
  const rows = await prisma.monthlyMetric.findMany({
    orderBy: { monthKey: "asc" },
  });

  return {
    periodLabel: "Jan – Dec",
    items: Array.isArray(rows) ? rows : [],
  };
}

export async function getUsersSalesChartData() {
  const { periodLabel, items } = await fetchMonthlySeriesSource();
  const series = items.map((item, idx) => sanitizePoint(item, idx));

  const maxSales = series.reduce((acc, d) => Math.max(acc, d.sales), 0);
  const maxUsers = series.reduce((acc, d) => Math.max(acc, d.users), 0);

  return {
    periodLabel,
    series,
    summary: {
      totalSales: series.reduce((acc, d) => acc + d.sales, 0),
      totalUsers: series.reduce((acc, d) => acc + d.users, 0),
      maxValue: Math.max(maxSales, maxUsers),
    },
  };
}