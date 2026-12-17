"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import {
  sanitizeProfileRecord,
  validateAndBuildProfilePayload,
} from "./profileHelpers";

export async function fetchAdminProfile() {
  let row = await prisma.adminProfile.findUnique({
    where: { id: "default" },
  });

  if (!row) {
    row = await prisma.adminProfile.create({
      data: {
        id: "default",
        fullName: "Admin User",
        role: "Administrator",
        email: "admin@example.com",
        phone: "",
        location: "",
        bio: "",
        avatar: "",
      },
    });
  }

  return sanitizeProfileRecord(row);
}

export async function saveAdminProfile(rawForm) {
  const { isValid, errors, payload } = validateAndBuildProfilePayload(rawForm);

  if (!isValid) {
    return {
      ok: false,
      errors,
      message: "Please fix the highlighted fields.",
      profile: null,
    };
  }

  try {
    const updated = await prisma.adminProfile.upsert({
      where: { id: "default" },
      update: {
        fullName: payload.fullName,
        role: payload.role,
        email: payload.email,
        phone: payload.phone,
        location: payload.location,
        bio: payload.bio,
        avatar: payload.avatar,
      },
      create: {
        id: "default",
        fullName: payload.fullName,
        role: payload.role,
        email: payload.email,
        phone: payload.phone,
        location: payload.location,
        bio: payload.bio,
        avatar: payload.avatar,
      },
    });

    revalidatePath("/profile");
    revalidatePath("/dashboard");

    return {
      ok: true,
      errors: {},
      message: "Profile updated successfully.",
      profile: sanitizeProfileRecord(updated),
    };
  } catch (err) {
    console.error("saveAdminProfile error:", err);
    return {
      ok: false,
      errors: {},
      message: "Could not update profile. Please try again.",
      profile: null,
    };
  }
}