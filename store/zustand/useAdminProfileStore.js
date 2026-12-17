"use client";

import { create } from "zustand";

const EMPTY_PROFILE_FORM = Object.freeze({
  fullName: "",
  role: "Administrator",
  email: "",
  phone: "",
  location: "",
  bio: "",
  avatar: "",
});

const ALLOWED_FIELDS = new Set(Object.keys(EMPTY_PROFILE_FORM));

export const useAdminProfileStore = create((set, get) => ({
  profile: null,
  form: { ...EMPTY_PROFILE_FORM },
  isEditing: false,
  errors: {},
  isSaving: false,
  statusMessage: "",
  errorMessage: "",

  initProfile: (profileData) => {
    if (!profileData) return;
    set({
      profile: profileData,
      form: {
        fullName: profileData.fullName || "",
        role: profileData.role || "Administrator",
        email: profileData.email || "",
        phone: profileData.phone || "",
        location: profileData.location || "",
        bio: profileData.bio || "",
        avatar: profileData.avatar || "",
      },
      isEditing: false, // ✅ সেভ হওয়ার পর এডিট মোড বন্ধ
      errors: {},
      statusMessage: "",
      errorMessage: "",
    });
  },

  setIsEditing: (editing) => {
    const currentProfile = get().profile;
    set((state) => ({
      isEditing: Boolean(editing),
      form:
        editing && currentProfile
          ? {
              fullName: currentProfile.fullName || "",
              role: currentProfile.role || "Administrator",
              email: currentProfile.email || "",
              phone: currentProfile.phone || "",
              location: currentProfile.location || "",
              bio: currentProfile.bio || "",
              avatar: currentProfile.avatar || "",
            }
          : state.form,
      errors: {},
      statusMessage: "",
      errorMessage: "",
    }));
  },

  setField: (field, value) =>
    set((state) => {
      if (!ALLOWED_FIELDS.has(field)) return state;
      const nextErrors = { ...state.errors };
      delete nextErrors[field];
      return {
        form: {
          ...state.form,
          [field]: value,
        },
        errors: nextErrors,
        errorMessage: "",
      };
    }),

  setErrors: (errors) =>
    set({
      errors: errors && typeof errors === "object" ? errors : {},
    }),

  setIsSaving: (isSaving) =>
    set({
      isSaving: Boolean(isSaving),
    }),

  setFeedback: ({ statusMessage = "", errorMessage = "" }) =>
    set({
      statusMessage,
      errorMessage,
    }),
}));