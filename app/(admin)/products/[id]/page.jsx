import React, { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  LuArrowLeft,
  LuStar,
  LuShoppingCart,
  LuHeart,
  LuTruck,
  LuPackage,
  LuMinus,
  LuPlus,
} from "react-icons/lu";
import { getProductById } from "@/features/dashboard/aip/productsService";
import ProductDetailsClient from "./ProductDetailsClient";

export const metadata = {
  title: "Product Details | Admin",
  description: "View full product details.",
};

export const dynamic = "force-dynamic";

async function ProductDetailsContent({ id }) {
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return <ProductDetailsClient product={product} />;
}

export default async function ProductDetailsPage({ params }) {
  const resolvedParams = await params;
  const id = resolvedParams?.id;

  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <div className="h-8 w-44 animate-pulse rounded-lg bg-slate-200" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="h-96 animate-pulse rounded-2xl bg-slate-200" />
            <div className="space-y-3">
              <div className="h-8 w-3/4 animate-pulse rounded-lg bg-slate-200" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200" />
              <div className="h-10 w-1/3 animate-pulse rounded-lg bg-slate-200" />
            </div>
          </div>
        </div>
      }
    >
      <ProductDetailsContent id={id} />
    </Suspense>
  );
}