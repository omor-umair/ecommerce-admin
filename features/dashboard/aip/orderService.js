"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import {
  sanitizeOrderRecord,
  validateAndBuildOrderPayload,
} from "./orderHelpers";

export async function fetchAllOrders() {
  const rows = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
  });
  return rows.map((item, idx) => sanitizeOrderRecord(item, idx));
}

export async function fetchOrderById(orderId) {
  const row = await prisma.order.findUnique({
    where: { id: String(orderId) },
  });
  return row ? sanitizeOrderRecord(row, 0) : null;
}

export async function createOrderRecord(rawForm) {
  const { isValid, errors, payload } = validateAndBuildOrderPayload(rawForm);

  if (!isValid) {
    return {
      ok: false,
      errors,
      message: "Please fix the highlighted fields.",
      order: null,
    };
  }

  try {
    const created = await prisma.order.create({
      data: {
        id: `ORD-${Date.now()}`,
        customerName: payload.customerName,
        customerEmail: payload.customerEmail,
        itemsCount: payload.itemsCount,
        totalAmount: payload.totalAmount,
        paymentStatus: payload.paymentStatus,
        status: payload.status,
      },
    });

    revalidatePath("/orders");
    revalidatePath("/dashboard");

    return {
      ok: true,
      errors: {},
      message: `Order "${created.id}" has been created.`,
      order: sanitizeOrderRecord(created, 0),
    };
  } catch (err) {
    console.error("createOrderRecord error:", err);
    return {
      ok: false,
      errors: {},
      message: "Could not create order.",
      order: null,
    };
  }
}

export async function updateOrderStatusRecord(orderId, nextStatus) {
  if (!["Pending", "Processing", "Shipped", "Delivered", "Cancelled"].includes(nextStatus)) {
    return { ok: false, message: "Invalid status." };
  }

  try {
    const updated = await prisma.order.update({
      where: { id: String(orderId) },
      data: { status: nextStatus },
    });

    revalidatePath("/orders");
    revalidatePath("/dashboard");

    return {
      ok: true,
      order: sanitizeOrderRecord(updated, 0),
      message: `Order ${orderId} updated to ${nextStatus}.`,
    };
  } catch (err) {
    console.error("updateOrderStatusRecord error:", err);
    return { ok: false, message: "Could not update order status." };
  }
}

export async function deleteOrderRecord(orderId) {
  try {
    await prisma.order.delete({
      where: { id: String(orderId) },
    });
    revalidatePath("/orders");
    revalidatePath("/dashboard");
    return { ok: true, id: orderId };
  } catch (err) {
    console.error("deleteOrderRecord error:", err);
    return { ok: false, message: "Could not delete order." };
  }
}