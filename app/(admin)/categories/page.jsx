import React, { Suspense } from "react";
import AllCategoriesTable from "@/components/admin/AllCategoriesTable";
import { fetchAllCategories } from "@/features/dashboard/aip/categoryService";

export const metadata = {
  title: "All Categories | Admin",
  description: "Browse, search, and manage product categories.",
};

async function AllCategoriesContent() {
  const categories = await fetchAllCategories();
  // console.log(categories)
  return <AllCategoriesTable initialCategories={categories} />;
}

export default function AllCategoriesPage() {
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
      <AllCategoriesContent />
    </Suspense>
  );
}