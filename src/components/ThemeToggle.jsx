"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { getUiDictionary } from "@/lib/i18n/ui";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle({ locale = DEFAULT_LOCALE }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const ui = getUiDictionary(locale).themeToggle;

  if (!mounted) return <div className="h-11 w-11 md:h-9 md:w-9" />;

  const isDark = resolvedTheme === "dark";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? ui.switchToLight : ui.switchToDark}
    >
      {isDark ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </Button>
  );
}