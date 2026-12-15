"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PendingLinkContent } from "@/components/LinkPendingIndicator";
import { LANGUAGE_TOGGLE_LABELS } from "@/lib/i18n/chrome-labels";
import {
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  normalizeLocale,
  switchLocalePath,
} from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

const SWITCH_LOCK_FALLBACK_MS = 5000;

const VARIANT_STYLES = {
  navbar: {
    group: "border-border bg-background",
    divider: "border-l border-border",
    active:
      "bg-primary text-primary-foreground dark:bg-primary dark:text-primary-foreground",
    inactive:
      "bg-background text-muted-foreground hover:bg-accent hover:text-accent-foreground active:bg-accent/80 dark:bg-background dark:text-muted-foreground dark:hover:bg-accent dark:hover:text-accent-foreground dark:active:bg-accent/80 focus-visible:outline-ring",
    switching:
      "bg-primary/10 text-foreground dark:bg-primary/10 dark:text-foreground focus-visible:outline-ring cursor-wait",
    progressBar: "bg-primary",
    progressTrack: "bg-primary/20",
  },
  pdf: {
    group: "border-zinc-500 dark:border-zinc-400 bg-white dark:bg-zinc-800",
    divider: "border-l border-zinc-500 dark:border-zinc-400",
    active: "bg-blue-700 text-white dark:bg-blue-700 dark:text-white",
    inactive:
      "bg-white text-zinc-700 hover:bg-zinc-50 active:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 dark:active:bg-zinc-600 focus-visible:outline-blue-700 dark:focus-visible:outline-blue-400",
    switching:
      "bg-blue-50 text-blue-800 dark:bg-blue-950/60 dark:text-blue-200 focus-visible:outline-blue-700 dark:focus-visible:outline-blue-400 cursor-wait",
    progressBar: "bg-blue-700 dark:bg-blue-400",
    progressTrack: "bg-blue-700/20 dark:bg-blue-400/20",
  },
};

const BASE_ITEM_CLASS =
  "relative inline-flex items-center justify-center min-h-[44px] min-w-[44px] lg:min-h-8 lg:min-w-0 px-3 lg:px-2.5 text-xs font-mono font-semibold tracking-tight whitespace-nowrap transition-[background-color,color,opacity] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-[-2px]";

function isModifiedNavigationClick(event) {
  return (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  );
}

export default function LanguageToggle({
  locale = DEFAULT_LOCALE,
  className = "",
  variant = "navbar",
  onSelect,
  ui,
  labels,
}) {
  const pathname = usePathname() || "/";
  const activeLocale = normalizeLocale(locale);
  const toggleUi =
    ui?.languageToggle ??
    ui ??
    labels ??
    LANGUAGE_TOGGLE_LABELS[activeLocale] ??
    LANGUAGE_TOGGLE_LABELS[DEFAULT_LOCALE];
  const styles = VARIANT_STYLES[variant] ?? VARIANT_STYLES.navbar;
  const [switchingState, setSwitchingState] = useState(null);
  const switchTimerRef = useRef(null);

  const isSwitching =
    switchingState !== null && switchingState.fromPath === pathname;

  useEffect(() => {
    if (switchTimerRef.current) {
      clearTimeout(switchTimerRef.current);
      switchTimerRef.current = null;
    }

    const resetTimer = setTimeout(() => {
      setSwitchingState(null);
    }, 0);

    return () => {
      clearTimeout(resetTimer);
    };
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (switchTimerRef.current) {
        clearTimeout(switchTimerRef.current);
        switchTimerRef.current = null;
      }
    };
  }, []);

  const handleLocaleSwitchClick = (event, targetLocale) => {
    if (isSwitching) {
      if (
        !event.metaKey &&
        !event.ctrlKey &&
        !event.shiftKey &&
        !event.altKey
      ) {
        event.preventDefault();
      }
      return;
    }

    if (isModifiedNavigationClick(event)) {
      return;
    }

    setSwitchingState({ fromPath: pathname, targetLocale });

    if (switchTimerRef.current) {
      clearTimeout(switchTimerRef.current);
    }
    switchTimerRef.current = setTimeout(() => {
      switchTimerRef.current = null;
      setSwitchingState(null);
    }, SWITCH_LOCK_FALLBACK_MS);

    onSelect?.(targetLocale);
  };

  return (
    <div
      role="group"
      aria-label={toggleUi.groupAriaLabel}
      className={cn(
        "inline-flex shrink-0 rounded-md border overflow-hidden",
        styles.group,
        className
      )}
    >
      {SUPPORTED_LOCALES.map((targetLocale, index) => {
        const isActive = activeLocale === targetLocale;
        const shortLabel =
          targetLocale === "id" ? toggleUi.idLabel : toggleUi.enLabel;
        const fullLabel =
          targetLocale === "id" ? toggleUi.idAriaLabel : toggleUi.enAriaLabel;

        if (isActive) {
          return (
            <span
              key={targetLocale}
              lang={targetLocale}
              aria-current="page"
              className={cn(
                BASE_ITEM_CLASS,
                "cursor-default select-none",
                index > 0 && styles.divider,
                styles.active
              )}
            >
              <span aria-hidden="true">{shortLabel}</span>
              <span className="sr-only">{fullLabel}</span>
            </span>
          );
        }

        const href = switchLocalePath(pathname, targetLocale);
        const isTargetSwitching =
          isSwitching && switchingState?.targetLocale === targetLocale;
        const switchingLabel =
          targetLocale === "id"
            ? toggleUi.switchingToId
            : toggleUi.switchingToEn;

        return (
          <Link
            key={targetLocale}
            href={href}
            hrefLang={targetLocale}
            lang={targetLocale}
            aria-label={fullLabel}
            aria-busy={isTargetSwitching ? "true" : undefined}
            aria-disabled={isSwitching || undefined}
            onClick={(event) => handleLocaleSwitchClick(event, targetLocale)}
            className={cn(
              BASE_ITEM_CLASS,
              index > 0 && styles.divider,
              isTargetSwitching
                ? styles.switching
                : isSwitching
                  ? cn(styles.inactive, "opacity-80 cursor-wait")
                  : styles.inactive
            )}
          >
            <PendingLinkContent
              mode="bar"
              delayClass="delay-100"
              dimChildrenClass="opacity-65"
              pendingLabel={switchingLabel}
              forcePending={isTargetSwitching}
              barClassName={styles.progressBar}
              trackClassName={styles.progressTrack}
              barInsetClass="inset-x-1.5 bottom-1"
              className="static"
            >
              {shortLabel}
            </PendingLinkContent>
          </Link>
        );
      })}
    </div>
  );
}