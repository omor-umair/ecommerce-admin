import React, { Suspense } from "react";
import Link from "next/link";
import { LuPlus } from "react-icons/lu";
import { getProductsForDashboard } from "@/features/dashboard/aip/productsService";
import ProductTable from "@/components/admin/ProductTable";

async function ProductsContent() {
  const { products, currency, filterMeta } = await getProductsForDashboard();

  return (
    <ProductTable
      products={products}
      currency={currency}
      filterMeta={filterMeta}
      storageKey="admin_products_page_size"
    />
  );
}

export default function ProductsPage() {
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Products
          </h1>
          <p className="text-sm text-slate-500">
            Manage catalog items, pricing, and stock levels
          </p>
        </div>

        <Link
          href="/products/add"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700"
        >
          <LuPlus className="h-4 w-4" />
          <span>ADD PRODUCT</span>
        </Link>
      </div>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
            Loading products...
          </div>
        }
      >
        <ProductsContent />
      </Suspense>
    </div>
  );
}