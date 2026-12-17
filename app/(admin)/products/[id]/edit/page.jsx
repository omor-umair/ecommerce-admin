import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import AddProductForm from "@/components/admin/AddProductForm";
import { getProductById } from "@/features/dashboard/aip/productsService";
import { prisma } from "@/lib/prisma";

export const metadata = {
  title: "Edit Product | Admin",
  description: "Edit an existing product in the catalog.",
};

export const dynamic = "force-dynamic";

async function EditProductContent({ id }) {
  const [product, categories] = await Promise.all([
    getProductById(id),
    prisma.category.findMany({
      select: { slug: true, name: true },
      orderBy: { sortOrder: "asc" },
    }),
  ]);

  if (!product) {
    notFound();
  }

  const categoryOptions = categories.map((c) => ({
    value: c.slug,
    label: c.name,
  }));

  return (
    <AddProductForm
      key={product.id}
      mode="edit"
      initialProduct={product}
      categoryOptions={categoryOptions}
    />
  );
}

export default async function EditProductPage({ params }) {
  const resolvedParams = await params;
  const id = resolvedParams?.id;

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
      <EditProductContent id={id} />
    </Suspense>
  );
}