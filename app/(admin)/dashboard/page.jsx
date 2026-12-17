import React, { Suspense } from "react";
import TotalInfoCard from "@/components/ui/TotalInfoCard";
import { getDashboardStats } from "@/features/dashboard/aip/dashboardService";
import { getProductsForDashboard } from "@/features/dashboard/aip/productsService";
import { getUsersForDashboard } from "@/features/dashboard/aip/usersService";
import { getUsersSalesChartData } from "@/features/dashboard/aip/analyticsChartService";
import ProductTable from "@/components/admin/ProductTable";
import UserTable from "@/components/admin/UserTable";
import UsersSalesAreaChart from "@/components/admin/UsersSalesAreaChart";
import OrdersTable from "@/components/admin/OrdersTable";
import { fetchAllOrders } from "@/features/dashboard/aip/orderService";

export const dynamic = "force-dynamic";

async function DashboardOverviewContent() {
  const orders = await fetchAllOrders();
  const [
    { stats, period, currency },
    { products, filterMeta },
    { users, filterMeta: userFilterMeta }, // ✅ userFilterMeta নামে destructure
    { series: chartSeries },
  ] = await Promise.all([
    getDashboardStats(),
    getProductsForDashboard(),
    getUsersForDashboard(),
    getUsersSalesChartData(),
  ]);

  return (
    
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
          Dashboard
        </h1>
        <p className="text-sm text-slate-500">{period}</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 min-[400px]:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
        {stats.map((item) => (
          <TotalInfoCard
            key={item.id}
            item={item}
            currency={currency}
            period={period}
          />
        ))}
      </div>

      {/* Total Users & Total Sales Area Chart */}
      <section aria-label="Users and sales analytics chart">
        <UsersSalesAreaChart data={chartSeries} />
      </section>

      {/* Product List Section */}
      <section aria-label="Product list section" className="space-y-2">
        <h2 className="text-base sm:text-lg font-bold text-slate-900">
          Product List
        </h2>
        <ProductTable
          products={products}
          currency={currency}
          filterMeta={filterMeta}
          storageKey="admin_products_page_size"
        />
      </section>

      {/* Users List Section with Filter & Pagination */}
      {/* <section aria-label="Users list section" className="space-y-2">
        <h2 className="text-base sm:text-lg font-bold text-slate-900">
          Users List
        </h2>
        <UserTable
          users={users}
          filterMeta={userFilterMeta}
          defaultPageSize={5}
        />
      </section> */}
      <section aria-label="Users list section" className="space-y-2">
        <h2 className="text-base sm:text-lg font-bold text-slate-900">
          Users List
        </h2>
        <OrdersTable initialOrders={orders} />
      </section>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <div className="h-8 w-44 animate-pulse rounded-lg bg-slate-200" />
          <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3 sm:gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-28 animate-pulse rounded-2xl bg-slate-200"
              />
            ))}
          </div>
          <div className="h-72 animate-pulse rounded-2xl bg-slate-200" />
          <div className="h-64 animate-pulse rounded-2xl bg-slate-200" />
          <div className="h-64 animate-pulse rounded-2xl bg-slate-200" />
        </div>
      }
    >
      <DashboardOverviewContent />
    </Suspense>
  );
}