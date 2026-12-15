"use client";

import { cn } from "@/lib/utils";

export function HairlineSpinner({ className = "h-3.5 w-3.5", active = true }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", active && "editorial-spin", className)}
    >
      <circle
        cx="8"
        cy="8"
        r="6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeOpacity="0.22"
      />
      <path
        d="M 8 2 A 6 6 0 0 1 14 8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function EditorialProgressBar({
  className = "",
  active = true,
  barClassName = "bg-primary",
  trackClassName = "bg-primary/15",
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "block h-[2px] w-full overflow-hidden rounded-full",
        trackClassName,
        className
      )}
    >
      <span
        className={cn(
          "block h-full w-2/5 rounded-full",
          barClassName,
          active && "editorial-progress-bar"
        )}
      />
    </span>
  );
}
