import React, { Suspense } from "react";
import AddCategoryForm from "@/components/admin/AddCategoryForm";
import { fetchCategoryById } from "@/features/dashboard/aip/categoryService";

export const metadata = {
  title: "Edit Category | Admin",
  description: "Edit an existing product category.",
};

async function EditCategoryContent({ id }) {
  const category = await fetchCategoryById(id);

  if (!category) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600">
        Category not found.{" "}
        <a href="/category" className="text-emerald-600 underline">
          Back to list
        </a>
      </div>
    );
  }

  // ✅ key দিয়ে ফর্ম রিসেট নিশ্চিত করা হলো
  return (
    <AddCategoryForm
      key={category.id}
      mode="edit"
      initialCategory={category}
    />
  );
}

export default async function EditCategoryPage({ params }) {
  const resolvedParams = await params;
  const id = resolvedParams?.id;

  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <div className="h-8 w-44 animate-pulse rounded-lg bg-slate-200" />
          <div className="h-72 animate-pulse rounded-2xl bg-slate-200" />
        </div>
      }
    >
      {/* ✅ EditCategoryContent-এ শুধু id পাঠাতে হবে */}
      <EditCategoryContent id={id} />
    </Suspense>
  );
}