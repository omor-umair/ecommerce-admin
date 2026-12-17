// "use client";

// import React from "react";
// import Link from "next/link";
// import {
//     LuUsers,
//     LuShoppingBag,
//     LuBox,
//     LuLayers,
//     LuDollarSign,
//     LuClock,
//     LuTrendingUp,
//     LuTrendingDown,
//     LuMinus,
// } from "react-icons/lu";

// const ICON_MAP = {
//     revenue: LuDollarSign,
//     orders: LuBox,
//     pending_orders: LuClock,
//     users: LuUsers,
//     products: LuShoppingBag,
//     categories: LuLayers,
// };

// const ACCENT_MAP = {
//     emerald: {
//         iconWrap: "bg-emerald-50 text-[#00a878] border-emerald-100",
//         topBar: "bg-[#00a878]",
//     },
//     indigo: {
//         iconWrap: "bg-indigo-50 text-indigo-600 border-indigo-100",
//         topBar: "bg-indigo-600",
//     },
//     amber: {
//         iconWrap: "bg-amber-50 text-amber-600 border-amber-100",
//         topBar: "bg-amber-500",
//     },
//     sky: {
//         iconWrap: "bg-sky-50 text-sky-600 border-sky-100",
//         topBar: "bg-sky-600",
//     },
//     violet: {
//         iconWrap: "bg-violet-50 text-violet-600 border-violet-100",
//         topBar: "bg-violet-600",
//     },
//     rose: {
//         iconWrap: "bg-rose-50 text-rose-600 border-rose-100",
//         topBar: "bg-rose-600",
//     },
// };

// function formatStatValue(value, format = "number", currency = "USD") {
//     const numeric = Number(value ?? 0);
//     if (format === "currency") {
//         return new Intl.NumberFormat("en-US", {
//             style: "currency",
//             currency,
//             maximumFractionDigits: 2,
//         }).format(numeric);
//     }
//     return new Intl.NumberFormat("en-US").format(numeric);
// }

// function TrendBadge({ changePercent = 0, trend = "neutral" }) {
//     const absVal = Math.abs(Number(changePercent ?? 0)).toFixed(1);

//     if (trend === "up" || Number(changePercent) > 0) {
//         return (
//             <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
//                 <LuTrendingUp className="h-3.5 w-3.5 shrink-0" />
//                 <span>+{absVal}%</span>
//             </span>
//         );
//     }

//     if (trend === "down" || Number(changePercent) < 0) {
//         return (
//             <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 text-xs font-medium text-rose-700">
//                 <LuTrendingDown className="h-3.5 w-3.5 shrink-0" />
//                 <span>-{absVal}%</span>
//             </span>
//         );
//     }

//     return (
//         <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
//             <LuMinus className="h-3.5 w-3.5 shrink-0" />
//             <span>0.0%</span>
//         </span>
//     );
// }

// const TotalInfoCard = ({
//     stats = [],
//     period = "Last 30 days",
//     currency = "USD",
// }) => {
//     return (
//         <section aria-label="Store KPI overview" className="w-full">
//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
//                 {stats.map((item) => {
//                     const Icon = ICON_MAP[item.key] || LuBox;
//                     const accent = ACCENT_MAP[item.accent] || ACCENT_MAP.emerald;

//                     const card = (
//                         <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
//                             <span
//                                 aria-hidden="true"
//                                 className={`absolute inset-x-0 top-0 h-1 ${accent.topBar} opacity-90`}
//                             />

//                             <div className="flex items-start justify-between gap-3">
//                                 <div className="min-w-0">
//                                     <p className="truncate text-xs font-semibold uppercase tracking-wider text-slate-500">
//                                         {item.title}
//                                     </p>
//                                     <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
//                                         {formatStatValue(item.value, item.format, currency)}
//                                     </p>
//                                 </div>

//                                 <div
//                                     className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${accent.iconWrap}`}
//                                 >
//                                     <Icon className="h-5 w-5" />
//                                 </div>
//                             </div>

//                             <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
//                                 <TrendBadge
//                                     changePercent={item.changePercent}
//                                     trend={item.trend}
//                                 />
//                                 <span className="truncate text-xs text-slate-500">
//                                     {item.formattedHint || period}
//                                 </span>
//                             </div>
//                         </div>
//                     );

//                     if (item.href) {
//                         return (
//                             <Link
//                                 key={item.id || item.key}
//                                 href={item.href}
//                                 className="block h-full rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00a878]"
//                             >
//                                 {card}
//                             </Link>
//                         );
//                     }

//                     return (
//                         <div key={item.id || item.key} className="h-full">
//                             {card}
//                         </div>
//                     );
//                 })}
//             </div>
//         </section>
//     );
// };

// export default TotalInfoCard;














// import {
//   LuDollarSign, LuShoppingCart, LuUsers, LuPackage,
//   LuCreditCard, LuMousePointerClick, LuClock, LuLayoutGrid,
//   LuTrendingUp, LuTrendingDown, LuMinus
// } from "react-icons/lu";

// const ICONS = {
//   revenue: LuDollarSign, orders: LuShoppingCart, users: LuUsers,
//   products: LuPackage, aov: LuCreditCard, conversion: LuMousePointerClick,
//   pending: LuClock, category: LuLayoutGrid,
// };

// const COLORS = {
//   emerald: "bg-emerald-500", blue: "bg-blue-500", indigo: "bg-indigo-500",
//   purple: "bg-purple-500", orange: "bg-orange-500", teal: "bg-teal-500",
//   amber: "bg-amber-500", pink: "bg-pink-500",
// };

// export default function TotalInfoCard({ title, formattedValue, change, trend, icon, color }) {
//   const Icon = ICONS[icon] || LuPackage;
//   const bgColor = COLORS[color] || "bg-gray-500";
//   const TrendIcon = trend === "up" ? LuTrendingUp : trend === "down" ? LuTrendingDown : LuMinus;

//   return (
//     <div className={`relative overflow-hidden rounded-lg p-5 text-white shadow-sm flex items-center justify-between ${bgColor}`}>
//       <div className="z-10">
//         <p className="text-sm font-medium text-white/90 mb-1">{title}</p>
//         <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">{formattedValue}</h3>
//         <div className="flex items-center gap-1 mt-2 text-xs font-medium text-white/80">
//           <TrendIcon className="w-3.5 h-3.5" />
//           <span>{change}% vs last month</span>
//         </div>
//       </div>
//       <div className="z-10 shrink-0">
//         <Icon className="w-10 h-10 text-white/30" strokeWidth={1.5} />
//       </div>
//       <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full blur-xl" />
//     </div>
//   );
// }























// import React from "react";
// import Link from "next/link";
// import {
//   LuDollarSign,
//   LuShoppingBag,
//   LuClock,
//   LuUsers,
//   LuPackage,
//   LuLayers,
//   LuArrowUpRight,
//   LuArrowDownRight,
// } from "react-icons/lu";

// const ICONS = {
//   revenue: LuDollarSign,
//   orders: LuShoppingBag,
//   pending_orders: LuClock,
//   users: LuUsers,
//   products: LuPackage,
//   categories: LuLayers,
// };

// const STYLES = {
//   revenue: {
//     iconBg: "bg-emerald-50 text-emerald-600",
//     borderTop: "border-t-emerald-500",
//   },
//   orders: {
//     iconBg: "bg-indigo-50 text-indigo-600",
//     borderTop: "border-t-indigo-500",
//   },
//   pending_orders: {
//     iconBg: "bg-amber-50 text-amber-600",
//     borderTop: "border-t-amber-500",
//   },
//   users: {
//     iconBg: "bg-sky-50 text-sky-600",
//     borderTop: "border-t-sky-500",
//   },
//   products: {
//     iconBg: "bg-violet-50 text-violet-600",
//     borderTop: "border-t-violet-500",
//   },
//   categories: {
//     iconBg: "bg-rose-50 text-rose-600",
//     borderTop: "border-t-rose-500",
//   },
// };

// function formatValue(value, format, currency) {
//   const num = Number(value) || 0;
//   if (format === "currency") {
//     return new Intl.NumberFormat("en-US", {
//       style: "currency",
//       currency: currency || "BDT",
//       maximumFractionDigits: 0,
//     }).format(num);
//   }
//   return new Intl.NumberFormat("en-US").format(num);
// }

// const TotalInfoCard = ({ item, currency = "BDT", period = "" }) => {
//   if (!item) return null;

//   const Icon = ICONS[item.key] || LuShoppingBag;
//   const style = STYLES[item.key] || STYLES.orders;
//   const isPositive = Number(item.changePercent) > 0;
//   const isNegative = Number(item.changePercent) < 0;

//   const content = (
//     <div
//       className={`h-full rounded-xl border border-slate-200 border-t-4 ${style.borderTop} bg-white p-3.5 sm:p-5 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between gap-3`}
//     >
//       <div className="flex items-start justify-between gap-2">
//         <div className="min-w-0">
//           <p className="truncate text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-500">
//             {item.title}
//           </p>
//           <h3 className="mt-1.5 truncate text-lg sm:text-2xl font-bold text-slate-900 tabular-nums">
//             {formatValue(item.value, item.format, currency)}
//           </h3>
//         </div>

//         <span
//           className={`flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg ${style.iconBg}`}
//         >
//           <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
//         </span>
//       </div>

//       <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs">
//         <span
//           className={`inline-flex items-center gap-0.5 font-medium ${
//             isPositive
//               ? "text-emerald-600"
//               : isNegative
//               ? "text-rose-600"
//               : "text-slate-500"
//           }`}
//         >
//           {isPositive && <LuArrowUpRight className="h-3.5 w-3.5" />}
//           {isNegative && <LuArrowDownRight className="h-3.5 w-3.5" />}
//           {Math.abs(Number(item.changePercent) || 0)}%
//         </span>

//         <span className="truncate text-slate-400">{item.hint || period}</span>
//       </div>
//     </div>
//   );

//   if (item.href) {
//     return (
//       <Link href={item.href} className="block h-full rounded-xl">
//         {content}
//       </Link>
//     );
//   }

//   return content;
// };

// export default TotalInfoCard;







import React from "react";
import Link from "next/link";
import {
  LuDollarSign,
  LuShoppingBag,
  LuClock,
  LuUsers,
  LuPackage,
  LuLayers,
  LuArrowUpRight,
  LuArrowDownRight,
} from "react-icons/lu";

const ICONS = {
  revenue: LuDollarSign,
  orders: LuShoppingBag,
  pending_orders: LuClock,
  users: LuUsers,
  products: LuPackage,
  categories: LuLayers,
};

const COLORFUL_THEMES = {
  revenue: {
    cardBg:
      "bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 text-white border-emerald-400/40 shadow-emerald-500/20",
    titleText: "text-emerald-50/95",
    valueText: "text-white",
    iconBox: "bg-white/20 text-white ring-1 ring-white/30 backdrop-blur-xs",
    divider: "border-white/20",
    trendUp: "bg-white/20 text-white",
    trendDown: "bg-rose-950/35 text-rose-100",
    trendNeutral: "bg-white/15 text-white/90",
    hintText: "text-emerald-50/90",
    ringFocus: "focus-visible:ring-emerald-400",
  },
  orders: {
    cardBg:
      "bg-gradient-to-br from-indigo-500 via-blue-600 to-sky-600 text-white border-indigo-400/40 shadow-indigo-500/20",
    titleText: "text-indigo-50/95",
    valueText: "text-white",
    iconBox: "bg-white/20 text-white ring-1 ring-white/30 backdrop-blur-xs",
    divider: "border-white/20",
    trendUp: "bg-white/20 text-white",
    trendDown: "bg-rose-950/35 text-rose-100",
    trendNeutral: "bg-white/15 text-white/90",
    hintText: "text-indigo-50/90",
    ringFocus: "focus-visible:ring-indigo-400",
  },
  pending_orders: {
    cardBg:
      "bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 text-white border-amber-300/50 shadow-orange-500/20",
    titleText: "text-amber-50/95",
    valueText: "text-white",
    iconBox: "bg-white/20 text-white ring-1 ring-white/30 backdrop-blur-xs",
    divider: "border-white/20",
    trendUp: "bg-white/20 text-white",
    trendDown: "bg-slate-950/25 text-white",
    trendNeutral: "bg-white/15 text-white/90",
    hintText: "text-amber-50/90",
    ringFocus: "focus-visible:ring-amber-400",
  },
  users: {
    cardBg:
      "bg-gradient-to-br from-sky-500 via-cyan-500 to-teal-500 text-white border-sky-400/40 shadow-sky-500/20",
    titleText: "text-sky-50/95",
    valueText: "text-white",
    iconBox: "bg-white/20 text-white ring-1 ring-white/30 backdrop-blur-xs",
    divider: "border-white/20",
    trendUp: "bg-white/20 text-white",
    trendDown: "bg-rose-950/35 text-rose-100",
    trendNeutral: "bg-white/15 text-white/90",
    hintText: "text-sky-50/90",
    ringFocus: "focus-visible:ring-sky-400",
  },
  products: {
    cardBg:
      "bg-gradient-to-br from-violet-500 via-purple-600 to-fuchsia-600 text-white border-violet-400/40 shadow-violet-500/20",
    titleText: "text-violet-50/95",
    valueText: "text-white",
    iconBox: "bg-white/20 text-white ring-1 ring-white/30 backdrop-blur-xs",
    divider: "border-white/20",
    trendUp: "bg-white/20 text-white",
    trendDown: "bg-slate-950/25 text-white",
    trendNeutral: "bg-white/15 text-white/90",
    hintText: "text-violet-50/90",
    ringFocus: "focus-visible:ring-violet-400",
  },
  categories: {
    cardBg:
      "bg-gradient-to-br from-rose-500 via-pink-500 to-orange-500 text-white border-rose-400/40 shadow-rose-500/20",
    titleText: "text-rose-50/95",
    valueText: "text-white",
    iconBox: "bg-white/20 text-white ring-1 ring-white/30 backdrop-blur-xs",
    divider: "border-white/20",
    trendUp: "bg-white/20 text-white",
    trendDown: "bg-slate-950/25 text-slate-100",
    trendNeutral: "bg-white/15 text-white/90",
    hintText: "text-rose-50/90",
    ringFocus: "focus-visible:ring-rose-400",
  },
};

function formatValue(value, format, currency) {
  const num = Number(value);
  const safeNum = Number.isFinite(num) ? num : 0;

  try {
    if (format === "currency") {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: currency || "BDT",
        maximumFractionDigits: 0,
      }).format(safeNum);
    }
    return new Intl.NumberFormat("en-US").format(safeNum);
  } catch {
    return String(safeNum);
  }
}

const TotalInfoCard = ({ item, currency = "BDT", period = "" }) => {
  if (!item) return null;

  const Icon = ICONS[item.key] || LuShoppingBag;
  const theme = COLORFUL_THEMES[item.key] || COLORFUL_THEMES.orders;
  const change = Number(item.changePercent);
  const safeChange = Number.isFinite(change) ? change : 0;
  const isPositive = safeChange > 0;
  const isNegative = safeChange < 0;

  const trendBadgeClass = isPositive
    ? theme.trendUp
    : isNegative
    ? theme.trendDown
    : theme.trendNeutral;

  const content = (
    <div
      className={`group relative h-full overflow-hidden rounded-2xl border ${theme.cardBg} p-3.5 sm:p-5 shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between gap-3`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10 transition-transform duration-300 group-hover:scale-125"
      />

      <div className="relative flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p
            className={`truncate text-[11px] sm:text-xs font-semibold uppercase tracking-wider ${theme.titleText}`}
          >
            {item.title}
          </p>
          <h3
            className={`mt-1.5 truncate text-lg sm:text-2xl font-bold tracking-tight ${theme.valueText} tabular-nums`}
          >
            {formatValue(item.value, item.format, currency)}
          </h3>
        </div>

        <span
          className={`flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl ${theme.iconBox}`}
        >
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
        </span>
      </div>

      <div
        className={`relative flex items-center justify-between gap-2 border-t ${theme.divider} pt-2.5 text-xs`}
      >
        <span
          className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-semibold tabular-nums ${trendBadgeClass}`}
        >
          {isPositive && <LuArrowUpRight className="h-3.5 w-3.5 shrink-0" />}
          {isNegative && <LuArrowDownRight className="h-3.5 w-3.5 shrink-0" />}
          {isPositive ? "+" : isNegative ? "-" : ""}
          {Math.abs(safeChange).toFixed(1)}%
        </span>

        <span className={`truncate ${theme.hintText}`}>
          {item.hint || period}
        </span>
      </div>
    </div>
  );

  if (item.href) {
    return (
      <Link
        href={item.href}
        className={`block h-full rounded-2xl focus:outline-none focus-visible:ring-2 ${theme.ringFocus}`}
      >
        {content}
      </Link>
    );
  }

  return content;
};

export default TotalInfoCard;
