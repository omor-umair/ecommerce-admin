import React, { Suspense } from "react";
import OrdersTable from "@/components/admin/OrdersTable";
import { fetchAllOrders } from "@/features/dashboard/aip/orderService";

export const metadata = {
  title: "Orders | Admin",
  description: "View and manage customer orders.",
};

export const dynamic = "force-dynamic"; // ✅ ক্যাশ বন্ধ

async function OrdersContent() {
  const orders = await fetchAllOrders();
  return <OrdersTable initialOrders={orders} />;
}

export default function OrdersPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <div className="h-8 w-44 animate-pulse rounded-lg bg-slate-200" />
          <div className="h-14 animate-pulse rounded-2xl bg-slate-200" />
          <div className="h-64 animate-pulse rounded-2xl bg-slate-200" />
        </div>
      }
    >
      <OrdersContent />
    </Suspense>
  );
}