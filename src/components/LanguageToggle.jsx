"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  normalizeLocale,
  switchLocalePath,
} from "@/lib/i18n/config";
import { getUiDictionary } from "@/lib/i18n/ui";
import { cn } from "@/lib/utils";

const VARIANT_STYLES = {
  navbar: {
    group: "border-border bg-background",
    divider: "border-l border-border",
    active:
      "bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/85 dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90 dark:active:bg-primary/85 focus-visible:outline-primary-foreground",
    inactive:
      "bg-background text-muted-foreground hover:bg-accent hover:text-accent-foreground active:bg-accent/80 dark:bg-background dark:text-muted-foreground dark:hover:bg-accent dark:hover:text-accent-foreground dark:active:bg-accent/80 focus-visible:outline-ring",
  },
  pdf: {
    group: "border-zinc-500 dark:border-zinc-400 bg-white dark:bg-zinc-800",
    divider: "border-l border-zinc-500 dark:border-zinc-400",
    active:
      "bg-blue-700 text-white hover:bg-blue-800 active:bg-blue-900 dark:bg-blue-700 dark:text-white dark:hover:bg-blue-600 dark:active:bg-blue-800 focus-visible:outline-white",
    inactive:
      "bg-white text-zinc-700 hover:bg-zinc-50 active:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 dark:active:bg-zinc-600 focus-visible:outline-blue-700 dark:focus-visible:outline-blue-400",
  },
};

const BASE_ITEM_CLASS =
  "inline-flex items-center justify-center min-h-[44px] min-w-[44px] lg:min-h-8 lg:min-w-0 px-3 lg:px-2.5 text-xs font-mono font-semibold tracking-tight whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px]";

export default function LanguageToggle({
  locale = DEFAULT_LOCALE,
  className = "",
  variant = "navbar",
}) {
  const pathname = usePathname() || "/";
  const activeLocale = normalizeLocale(locale);
  const ui = getUiDictionary(activeLocale);
  const styles = VARIANT_STYLES[variant] ?? VARIANT_STYLES.navbar;

  return (
    <div
      role="group"
      aria-label={ui.languageToggle.groupAriaLabel}
      className={cn(
        "inline-flex shrink-0 rounded-md border overflow-hidden",
        styles.group,
        className
      )}
    >
      {SUPPORTED_LOCALES.map((targetLocale, index) => {
        const isActive = activeLocale === targetLocale;
        const href = switchLocalePath(pathname, targetLocale);
        const shortLabel =
          targetLocale === "id"
            ? ui.languageToggle.idLabel
            : ui.languageToggle.enLabel;
        const fullLabel =
          targetLocale === "id"
            ? ui.languageToggle.idAriaLabel
            : ui.languageToggle.enAriaLabel;

        return (
          <Link
            key={targetLocale}
            href={href}
            hrefLang={targetLocale}
            lang={targetLocale}
            aria-label={fullLabel}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              BASE_ITEM_CLASS,
              index > 0 && styles.divider,
              isActive ? styles.active : styles.inactive
            )}
          >
            {shortLabel}
          </Link>
        );
      })}
    </div>
  );
}