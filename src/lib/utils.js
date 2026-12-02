import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export const CONTROL_CHAR_PATTERN = /[\u0000-\u001F\u007F]/;
const HTTP_SCHEME_PREFIX_PATTERN = /^https?:\/\//i;
const FORMSPREE_HOSTNAME = "formspree.io";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function getSafeHttpUrl(value) {
  if (typeof value !== "string" || CONTROL_CHAR_PATTERN.test(value)) {
    return null;
  }

  const trimmed = value.trim();
  if (!trimmed || !HTTP_SCHEME_PREFIX_PATTERN.test(trimmed)) {
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    if (
      (parsed.protocol === "http:" || parsed.protocol === "https:") &&
      !parsed.username &&
      !parsed.password
    ) {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

export function getSafeFormspreeUrl(value) {
  const safeUrl = getSafeHttpUrl(value);
  if (!safeUrl) {
    return null;
  }

  try {
    const parsed = new URL(safeUrl);
    if (
      parsed.protocol === "https:" &&
      parsed.hostname === FORMSPREE_HOSTNAME &&
      !parsed.port &&
      parsed.href.startsWith("https://formspree.io/")
    ) {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

export function getSafeMediaUrl(value) {
  if (typeof value !== "string" || CONTROL_CHAR_PATTERN.test(value)) {
    return null;
  }

  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }

  if (
    trimmed.startsWith("/") &&
    !trimmed.startsWith("//") &&
    !trimmed.includes("..") &&
    !trimmed.includes("\\")
  ) {
    return trimmed;
  }

  return getSafeHttpUrl(trimmed);
}

export function isVideoMediaUrl(value) {
  if (typeof value !== "string") {
    return false;
  }
  const cleanPath = value.split("?")[0].split("#")[0].toLowerCase();
  return cleanPath.endsWith(".mp4") || cleanPath.endsWith(".webm");
}