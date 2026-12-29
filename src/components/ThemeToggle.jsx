"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { THEME_TOGGLE_LABELS } from "@/lib/i18n/chrome-labels";
import { DEFAULT_LOCALE, normalizeLocale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle({
  locale = DEFAULT_LOCALE,
  className = "",
  ui,
  labels,
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const activeLocale = normalizeLocale(locale);
  const toggleUi =
    ui?.themeToggle ??
    ui ??
    labels ??
    THEME_TOGGLE_LABELS[activeLocale] ??
    THEME_TOGGLE_LABELS[DEFAULT_LOCALE];

  if (!mounted) {
    return <div className={cn("h-11 w-11 md:h-9 md:w-9", className)} />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className={cn(className)}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? toggleUi.switchToLight : toggleUi.switchToDark}
    >
      {isDark ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </Button>
  );
}