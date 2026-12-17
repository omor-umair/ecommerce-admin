"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function deleteProductById(productId) {
  try {
    await prisma.product.delete({
      where: { id: Number(productId) },
    });
    revalidatePath("/products");
    revalidatePath("/dashboard");
    return { ok: true, id: productId };
  } catch (err) {
    console.error("deleteProductById error:", err);
    return { ok: false, message: "Failed to delete product." };
  }
}