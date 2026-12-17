function cleanText(val, maxLen = 160) {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}

function isSafeImageSrc(src) {
  const trimmed = cleanText(src, 800);
  if (!trimmed) return true;
  if (trimmed.startsWith("/")) return true;
  if (trimmed.startsWith("data:image/")) {
    return /^data:image\/(png|jpe?g|webp|avif|gif);base64,/i.test(trimmed);
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function sanitizeProfileRecord(item) {
  return {
    id: cleanText(String(item?.id || "default"), 50),
    fullName: cleanText(item?.fullName, 120) || "Admin User",
    role: cleanText(item?.role, 80) || "Administrator",
    email: cleanText(item?.email, 160),
    phone: cleanText(item?.phone, 40),
    location: cleanText(item?.location, 140),
    bio: cleanText(item?.bio, 500),
    avatar: isSafeImageSrc(item?.avatar) ? cleanText(item?.avatar, 800) : "",
    lastLogin:
      item?.lastLogin instanceof Date
        ? item.lastLogin.toISOString()
        : typeof item?.lastLogin === "string" && item.lastLogin.trim()
        ? item.lastLogin.trim()
        : new Date().toISOString(),
  };
}

export function validateAndBuildProfilePayload(rawForm) {
  const errors = {};

  const fullName = cleanText(rawForm?.fullName, 120);
  const role = cleanText(rawForm?.role, 80) || "Administrator";
  const email = cleanText(rawForm?.email, 160);
  const phone = cleanText(rawForm?.phone, 40);
  const location = cleanText(rawForm?.location, 140);
  const bio = cleanText(rawForm?.bio, 500);
  const avatar = cleanText(rawForm?.avatar, 800);

  if (!fullName || fullName.length < 2) {
    errors.fullName = "Full name is required (at least 2 characters).";
  }

  if (!email) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!isSafeImageSrc(avatar)) {
    errors.avatar =
      "Use a valid image URL (https://...), relative path (/...), or uploaded image.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    payload: { fullName, role, email, phone, location, bio, avatar },
  };
}