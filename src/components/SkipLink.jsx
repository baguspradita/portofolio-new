"use client";

import { usePathname } from "next/navigation";
import { getUiDictionary } from "@/lib/i18n/ui";

function resolvePathnameLocale(pathname) {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "id";
}

export default function SkipLink() {
  const pathname = usePathname() || "/";
  const activeLocale = resolvePathnameLocale(pathname);
  const skipLabel = getUiDictionary(activeLocale).layout.skipToMain;

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:outline-2 focus:outline-offset-2 focus:outline-ring"
    >
      {skipLabel}
    </a>
  );
}