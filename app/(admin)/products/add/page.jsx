import React, { Suspense } from "react";
import AddProductForm from "@/components/admin/AddProductForm";
import { prisma } from "@/lib/prisma";

export const metadata = {
  title: "Add Product | Admin",
  description: "Add a new product to the catalog.",
};

export const dynamic = "force-dynamic";

async function AddProductContent() {
  // ✅ ডেটাবেস থেকে ক্যাটাগরি লিস্ট আনুন
  const categories = await prisma.category.findMany({
    select: { slug: true, name: true },
    orderBy: { sortOrder: "asc" },
  });

  const categoryOptions = categories.map((c) => ({
    value: c.slug,
    label: c.name,
  }));

  return (
    <AddProductForm
      mode="create"
      initialProduct={null}
      categoryOptions={categoryOptions}
    />
  );
}

export default function AddProductPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <div className="h-8 w-44 animate-pulse rounded-lg bg-slate-200" />
          <div className="h-72 animate-pulse rounded-2xl bg-slate-200" />
          <div className="h-56 animate-pulse rounded-2xl bg-slate-200" />
        </div>
      }
    >
      <AddProductContent />
    </Suspense>
  );
}