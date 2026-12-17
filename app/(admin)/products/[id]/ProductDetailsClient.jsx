"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LuArrowLeft,
  LuStar,
  LuShoppingCart,
  LuHeart,
  LuTruck,
  LuPackage,
  LuMinus,
  LuPlus,
  LuTrash2,
  LuPencil,
} from "react-icons/lu";
import { deleteProductById } from "@/features/dashboard/aip/deleteProductService";

function formatMoney(amount, currency = "BDT") {
  const num = Number(amount);
  const safe = Number.isFinite(num) ? num : 0;
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(safe);
  } catch {
    return `${currency} ${safe.toFixed(2)}`;
  }
}

function StarRating({ rating = 0, reviewCount = 0 }) {
  const val = Math.min(5, Math.max(0, Number(rating) || 0));
  const filled = Math.round(val);

  return (
    <div className="inline-flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <LuStar
            key={n}
            className={`h-4 w-4 ${
              n <= filled
                ? "fill-amber-400 text-amber-400"
                : "text-slate-300"
            }`}
          />
        ))}
      </div>
      <span className="text-xs text-slate-500">
        Review ({reviewCount || 0})
      </span>
    </div>
  );
}

export default function ProductDetailsClient({ product }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const images =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : product.imageUrl
      ? [product.imageUrl]
      : [];

  const [activeImage, setActiveImage] = useState(images[0] || null);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(
    Array.isArray(product.sizes) && product.sizes.length > 0
      ? product.sizes[0]
      : null
  );
  const [selectedColor, setSelectedColor] = useState(
    Array.isArray(product.colors) && product.colors.length > 0
      ? product.colors[0]
      : null
  );
  const [wishlisted, setWishlisted] = useState(false);

  const title = product.title || product.name || "Untitled Product";
  const price = Number(product.price) || 0;
  const oldPrice =
    product.oldPrice != null
      ? Number(product.oldPrice)
      : product.compareAtPrice != null
      ? Number(product.compareAtPrice)
      : null;
  const discount =
    product.discount != null
      ? Number(product.discount)
      : product.discountPercent != null
      ? Number(product.discountPercent)
      : 0;
  const stock = Number(product.stock) || 0;
  const isOutOfStock = stock <= 0;

  const decrementQty = () => setQuantity((q) => Math.max(1, q - 1));
  const incrementQty = () => setQuantity((q) => Math.min(stock || 99, q + 1));

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    // এখানে আপনার কার্ট লজিক / Redux dispatch বসান
    console.log("Add to cart:", {
      id: product.id,
      quantity,
      selectedSize,
      selectedColor,
    });
  };

  const handleDelete = async () => {
    if (isDeleting) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete "${title}"?`
    );
    if (!confirmed) return;

    setIsDeleting(true);
    try {
      const result = await deleteProductById(product.id);
      if (!result.ok) {
        alert(result.message || "Failed to delete product.");
        return;
      }
      router.push("/products");
      router.refresh();
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete product.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Top bar: Back link + Edit/Delete buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-slate-900"
        >
          <LuArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Products</span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href={`/products/${product.id}/edit`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <LuPencil className="h-4 w-4" />
            <span>Edit</span>
          </Link>

          <button
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <LuTrash2 className="h-4 w-4" />
            <span>{isDeleting ? "Deleting..." : "Delete"}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* LEFT: Image Gallery */}
        <div className="space-y-3">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {activeImage ? (
              <img
                src={activeImage}
                alt={title}
                className="h-full w-full object-contain p-4"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-slate-400">
                <LuPackage className="h-16 w-16" />
              </div>
            )}

            {discount > 0 && (
              <span className="absolute left-3 top-3 inline-flex items-center rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-bold text-white shadow">
                {discount}%
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex flex-wrap gap-2.5">
              {images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  className={`h-16 w-16 overflow-hidden rounded-xl border bg-white p-1 transition ${
                    activeImage === img
                      ? "border-emerald-600 ring-2 ring-emerald-600/20"
                      : "border-slate-200 hover:border-emerald-400"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${title} thumbnail ${idx + 1}`}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT: Details */}
        <div className="space-y-4">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-600">
            <span>
              Brand:{" "}
              <strong className="text-slate-800">
                {product.brand || "—"}
              </strong>
            </span>
            <span>
              Category:{" "}
              <strong className="text-slate-800">
                {product.category || "—"}
              </strong>
            </span>
            <StarRating
              rating={product.rating}
              reviewCount={product.reviewCount}
            />
          </div>

          {/* Price & Stock */}
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="text-2xl sm:text-3xl font-bold text-emerald-600">
              {formatMoney(price, product.currency || "USD")}
            </span>
            {oldPrice && oldPrice > price && (
              <span className="text-base text-slate-400 line-through">
                {formatMoney(oldPrice, product.currency || "USD")}
              </span>
            )}
            <span
              className={`text-xs font-semibold ${
                isOutOfStock ? "text-rose-600" : "text-emerald-700"
              }`}
            >
              {isOutOfStock
                ? "Out of Stock"
                : `Available In Stock: ${stock} Items`}
            </span>
          </div>

          {/* Weight & Unit */}
          {(product.weight || product.unit) && (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs sm:text-sm text-slate-600">
              {product.weight && (
                <span>
                  Weight:{" "}
                  <strong className="text-slate-800">{product.weight}</strong>
                </span>
              )}
              {product.unit && (
                <span>
                  Unit:{" "}
                  <strong className="text-slate-800">{product.unit}</strong>
                </span>
              )}
            </div>
          )}

          {/* Free Shipping */}
          {product.freeShipping && (
            <div className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-emerald-700">
              <LuTruck className="h-4 w-4" />
              <span>Eligible for Free Shipping</span>
            </div>
          )}

          {/* Sizes */}
          {Array.isArray(product.sizes) && product.sizes.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-slate-700">Size:</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${
                      selectedSize === sz
                        ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                        : "border-slate-200 bg-white text-slate-700 hover:border-emerald-400"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Colors */}
          {Array.isArray(product.colors) && product.colors.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-slate-700">Color:</p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((col) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => setSelectedColor(col)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${
                      selectedColor === col
                        ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                        : "border-slate-200 bg-white text-slate-700 hover:border-emerald-400"
                    }`}
                  >
                    {col}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Add to Cart + Wishlist */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white">
              <button
                type="button"
                onClick={decrementQty}
                disabled={quantity <= 1}
                className="px-3 py-2 text-slate-600 hover:text-slate-900 disabled:opacity-40"
              >
                <LuMinus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-sm font-semibold text-slate-800 tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={incrementQty}
                disabled={isOutOfStock || quantity >= stock}
                className="px-3 py-2 text-slate-600 hover:text-slate-900 disabled:opacity-40"
              >
                <LuPlus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <LuShoppingCart className="h-4 w-4" />
              <span>Add to Cart</span>
            </button>

            <button
              type="button"
              onClick={() => setWishlisted((v) => !v)}
              aria-label="Toggle wishlist"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition ${
                wishlisted
                  ? "border-rose-300 bg-rose-50 text-rose-600"
                  : "border-slate-200 bg-white text-slate-500 hover:text-rose-600"
              }`}
            >
              <LuHeart
                className={`h-4 w-4 ${wishlisted ? "fill-rose-500" : ""}`}
              />
            </button>
          </div>

          {/* Description */}
          {product.description && (
            <div className="pt-4 border-t border-slate-100">
              <h2 className="text-sm font-bold text-slate-900 mb-1.5">
                Description
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {product.description}
              </p>
            </div>
          )}

          {/* Additional info (flags) */}
          <div className="flex flex-wrap gap-2 pt-2">
            {product.onSale && (
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-600/20">
                On Sale
              </span>
            )}
            {product.isPopular && (
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 ring-1 ring-indigo-600/20">
                Popular
              </span>
            )}
            {product.status && (
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${
                  product.status === "Out of Stock"
                    ? "bg-rose-50 text-rose-700 ring-rose-600/20"
                    : product.status === "Low Stock"
                    ? "bg-amber-50 text-amber-700 ring-amber-600/20"
                    : "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
                }`}
              >
                {product.status}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}