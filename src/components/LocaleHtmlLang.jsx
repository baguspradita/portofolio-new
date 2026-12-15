"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { normalizeLocale } from "@/lib/i18n/config";

function resolvePathnameLocale(pathname) {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "id";
}

export default function LocaleHtmlLang({ locale }) {
  const pathname = usePathname() || "/";
  const activeLocale =
    typeof locale === "string" && locale.trim()
      ? normalizeLocale(locale)
      : resolvePathnameLocale(pathname);

  useEffect(() => {
    document.documentElement.lang = activeLocale;
  }, [activeLocale]);

  return null;
}