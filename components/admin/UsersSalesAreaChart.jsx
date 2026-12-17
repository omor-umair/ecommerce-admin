"use client";

import React, { useMemo } from "react";
import { useAnalyticsChartStore } from "@/store/zustand/useAnalyticsChartStore";

const METRIC_CONFIG = {
  sales: {
    key: "sales",
    title: "Total Sales",
    stroke: "#10b981", // emerald-500
    fillTop: "#2dd4bf", // teal-400
    fillBottom: "#99f6e4", // teal-200
    dotFill: "#059669", // emerald-600
    activeBadgeClass:
      "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20 font-semibold",
    inactiveTextClass:
      "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-medium",
    valueTextClass: "text-emerald-600",
  },
  users: {
    key: "users",
    title: "Total Users",
    stroke: "#2563eb", // blue-600
    fillTop: "#60a5fa", // blue-400
    fillBottom: "#bfdbfe", // blue-200
    dotFill: "#1d4ed8", // blue-700
    activeBadgeClass:
      "bg-blue-50 text-blue-700 ring-1 ring-blue-600/20 font-semibold",
    inactiveTextClass:
      "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-medium",
    valueTextClass: "text-blue-600",
  },
};

function computeNiceMax(rawMax, steps = 4) {
  const safeMax = Number.isFinite(rawMax) && rawMax > 0 ? rawMax : 100;
  const roughStep = safeMax / steps;
  const magnitude = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const normalized = roughStep / magnitude;

  let niceStep = magnitude;
  if (normalized <= 1) niceStep = 1 * magnitude;
  else if (normalized <= 1.5) niceStep = 1.5 * magnitude;
  else if (normalized <= 2) niceStep = 2 * magnitude;
  else if (normalized <= 2.5) niceStep = 2.5 * magnitude;
  else if (normalized <= 3) niceStep = 3 * magnitude;
  else if (normalized <= 5) niceStep = 5 * magnitude;
  else niceStep = 10 * magnitude;

  return Math.max(niceStep * steps, niceStep);
}

function buildSmoothAreaPaths(points, baselineY) {
  if (!Array.isArray(points) || points.length === 0) {
    return { linePath: "", areaPath: "" };
  }

  if (points.length === 1) {
    const p = points[0];
    const linePath = `M ${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
    const areaPath = `${linePath} L ${p.x.toFixed(2)} ${baselineY.toFixed(2)} Z`;
    return { linePath, areaPath };
  }

  let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  const tension = 0.22;

  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;

    const cp1x = p1.x + (p2.x - p0.x) * tension;
    const cp1y = Math.min(
      baselineY,
      Math.max(0, p1.y + (p2.y - p0.y) * tension)
    );

    const cp2x = p2.x - (p3.x - p1.x) * tension;
    const cp2y = Math.min(
      baselineY,
      Math.max(0, p2.y - (p3.y - p1.y) * tension)
    );

    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }

  const last = points[points.length - 1];
  const first = points[0];
  const areaPath = `${d} L ${last.x.toFixed(2)} ${baselineY.toFixed(2)} L ${first.x.toFixed(2)} ${baselineY.toFixed(2)} Z`;

  return { linePath: d, areaPath };
}

export default function UsersSalesAreaChart({
  data = [],
  title = "Total Users & Total Sales",
  className = "",
}) {
  const activeMetric = useAnalyticsChartStore((s) => s.activeMetric);
  const hoveredIndex = useAnalyticsChartStore((s) => s.hoveredIndex);
  const setActiveMetric = useAnalyticsChartStore((s) => s.setActiveMetric);
  const setHoveredIndex = useAnalyticsChartStore((s) => s.setHoveredIndex);

  const metricMeta = METRIC_CONFIG[activeMetric] || METRIC_CONFIG.sales;

  const normalizedPoints = useMemo(() => {
    if (!Array.isArray(data)) return [];
    return data.map((item, idx) => ({
      id: item?.id ?? `pt-${idx}`,
      label:
        typeof item?.label === "string" && item.label.trim()
          ? item.label.trim()
          : `P${idx + 1}`,
      value: Math.max(0, Number(item?.[metricMeta.key]) || 0),
    }));
  }, [data, metricMeta.key]);

  const yTicksCount = 4;
  const yMax = useMemo(() => {
    const maxVal = normalizedPoints.reduce(
      (max, pt) => Math.max(max, pt.value),
      0
    );
    return computeNiceMax(maxVal, yTicksCount);
  }, [normalizedPoints]);

  const yTicks = useMemo(() => {
    const step = yMax / yTicksCount;
    const ticks = [];
    for (let i = yTicksCount; i >= 0; i--) {
      ticks.push(Math.round(step * i));
    }
    return ticks;
  }, [yMax]);

  // Full-width internal coordinate system
  const svgWidth = 1200;
  const svgHeight = 320;
  const padLeft = 18;
  const padRight = 18;
  const padTop = 16;
  const padBottom = 16;

  const plotWidth = svgWidth - padLeft - padRight;
  const plotHeight = svgHeight - padTop - padBottom;
  const baselineY = padTop + plotHeight;

  const plotted = useMemo(() => {
    const count = normalizedPoints.length;
    if (count === 0) return [];

    return normalizedPoints.map((pt, idx) => {
      const x =
        count === 1
          ? padLeft + plotWidth / 2
          : padLeft + (idx / (count - 1)) * plotWidth;
      const ratio = yMax > 0 ? Math.min(1, pt.value / yMax) : 0;
      const y = baselineY - ratio * plotHeight;
      return {
        ...pt,
        index: idx,
        x,
        y,
        xPercent: (x / svgWidth) * 100,
        yPercent: (y / svgHeight) * 100,
      };
    });
  }, [normalizedPoints, yMax, padLeft, plotWidth, baselineY, plotHeight]);

  const { linePath, areaPath } = useMemo(
    () => buildSmoothAreaPaths(plotted, baselineY),
    [plotted, baselineY]
  );

  const activePoint =
    hoveredIndex !== null && plotted[hoveredIndex] ? plotted[hoveredIndex] : null;

  const gradientId = `area-grad-${metricMeta.key}`;

  return (
    <section
      aria-label={title}
      className={`w-full rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-2xs ${className}`}
    >
      {/* Header + Top Right Metric Toggles */}
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900">
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setActiveMetric("sales")}
            aria-pressed={activeMetric === "sales"}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs sm:text-sm transition ${
              activeMetric === "sales"
                ? metricMeta.activeBadgeClass
                : METRIC_CONFIG.sales.inactiveTextClass
            }`}
          >
            Total Sales
          </button>

          <button
            type="button"
            onClick={() => setActiveMetric("users")}
            aria-pressed={activeMetric === "users"}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs sm:text-sm transition ${
              activeMetric === "users"
                ? metricMeta.activeBadgeClass
                : METRIC_CONFIG.users.inactiveTextClass
            }`}
          >
            Total Users
          </button>
        </div>
      </div>

      {/* Main Chart Body: Y-Axis Labels + Full-Width Plot + X-Axis Labels */}
      <div
        className="w-full select-none"
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {plotted.length === 0 ? (
          <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-slate-200 text-sm text-slate-500">
            No chart data available.
          </div>
        ) : (
          <div className="flex items-stretch gap-2.5 sm:gap-4">
            {/* Readable Y-Axis Labels */}
            <div className="flex h-64 sm:h-72 lg:h-80 shrink-0 flex-col justify-between py-2.5 sm:py-3 text-right">
              {yTicks.map((tickVal, idx) => (
                <span
                  key={`${tickVal}-${idx}`}
                  className="text-xs sm:text-sm font-medium text-slate-500 tabular-nums leading-none"
                >
                  {tickVal.toLocaleString("en-US")}
                </span>
              ))}
            </div>

            {/* Plot + X-Axis Wrapper */}
            <div className="min-w-0 flex-1">
              <div className="relative h-64 sm:h-72 lg:h-80 w-full">
                <svg
                  viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                  preserveAspectRatio="none"
                  className="h-full w-full overflow-visible"
                  role="img"
                  aria-label={`${title} showing ${metricMeta.title}`}
                >
                  <defs>
                    <linearGradient
                      id={gradientId}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor={metricMeta.fillTop}
                        stopOpacity="0.42"
                      />
                      <stop
                        offset="100%"
                        stopColor={metricMeta.fillBottom}
                        stopOpacity="0.06"
                      />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Dashed Grid Lines */}
                  {yTicks.map((tickVal, idx) => {
                    const yPos = padTop + (idx / yTicksCount) * plotHeight;
                    return (
                      <line
                        key={`${tickVal}-${idx}`}
                        x1={padLeft}
                        y1={yPos}
                        x2={svgWidth - padRight}
                        y2={yPos}
                        stroke="#cbd5e1"
                        strokeDasharray="4 4"
                        strokeWidth="1.25"
                        vectorEffect="non-scaling-stroke"
                      />
                    );
                  })}

                  {/* Vertical Dashed Grid Lines */}
                  {plotted.map((pt) => (
                    <line
                      key={`v-${pt.id}`}
                      x1={pt.x}
                      y1={padTop}
                      x2={pt.x}
                      y2={baselineY}
                      stroke="#e2e8f0"
                      strokeDasharray="4 4"
                      strokeWidth="1.25"
                      vectorEffect="non-scaling-stroke"
                    />
                  ))}

                  {/* Shaded Area */}
                  {areaPath && (
                    <path d={areaPath} fill={`url(#${gradientId})`} />
                  )}

                  {/* Smooth Curve */}
                  {linePath && (
                    <path
                      d={linePath}
                      fill="none"
                      stroke={metricMeta.stroke}
                      strokeWidth="2.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  )}

                  {/* Active Hover Guide Line & Point Dot */}
                  {activePoint && (
                    <>
                      <line
                        x1={activePoint.x}
                        y1={padTop}
                        x2={activePoint.x}
                        y2={baselineY}
                        stroke={metricMeta.stroke}
                        strokeDasharray="3 3"
                        strokeWidth="1.5"
                        vectorEffect="non-scaling-stroke"
                      />
                      <circle
                        cx={activePoint.x}
                        cy={activePoint.y}
                        r="5.5"
                        fill={metricMeta.dotFill}
                        stroke="#ffffff"
                        strokeWidth="2"
                        vectorEffect="non-scaling-stroke"
                      />
                    </>
                  )}

                  {/* Hover / Tap Hit Columns */}
                  {plotted.map((pt, idx) => {
                    const colWidth =
                      plotted.length > 1 ? plotWidth / plotted.length : plotWidth;
                    const colX = pt.x - colWidth / 2;
                    const clampedX = Math.max(padLeft, colX);
                    const clampedW = Math.min(
                      colWidth,
                      svgWidth - padRight - clampedX
                    );
                    return (
                      <rect
                        key={`hit-${pt.id}`}
                        x={clampedX}
                        y={padTop}
                        width={Math.max(0, clampedW)}
                        height={plotHeight}
                        fill="transparent"
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredIndex(idx)}
                        onClick={() =>
                          setHoveredIndex(hoveredIndex === idx ? null : idx)
                        }
                      />
                    );
                  })}
                </svg>

                {/* Crisp, Touch- & Mobile-Friendly Tooltip */}
                {activePoint && (
                  <div
                    style={{
                      left: `${Math.min(
                        84,
                        Math.max(16, activePoint.xPercent)
                      )}%`,
                      top: `${Math.min(
                        78,
                        Math.max(14, activePoint.yPercent)
                      )}%`,
                    }}
                    className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full rounded-xl border border-slate-200 bg-white/95 px-3 py-2 sm:px-3.5 sm:py-2.5 text-left shadow-lg backdrop-blur-xs"
                  >
                    <p className="text-xs sm:text-sm font-bold uppercase tracking-wide text-slate-900">
                      {activePoint.label}
                    </p>
                    <p
                      className={`mt-0.5 text-xs sm:text-sm font-semibold tabular-nums ${metricMeta.valueTextClass}`}
                    >
                      count : {activePoint.value.toLocaleString("en-US")}
                    </p>
                  </div>
                )}
              </div>

              {/* Readable X-Axis Month Labels */}
              <div className="mt-2.5 flex items-center justify-between px-0.5">
                {plotted.map((pt) => {
                  const isActive = activePoint?.index === pt.index;
                  return (
                    <button
                      key={`lbl-${pt.id}`}
                      type="button"
                      onMouseEnter={() => setHoveredIndex(pt.index)}
                      onClick={() =>
                        setHoveredIndex(hoveredIndex === pt.index ? null : pt.index)
                      }
                      className={`cursor-pointer rounded px-0.5 py-0.5 text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-tight sm:tracking-normal transition ${
                        isActive
                          ? `${metricMeta.valueTextClass} bg-slate-100`
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {pt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}