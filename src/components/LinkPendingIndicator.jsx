"use client";

import { useLinkStatus } from "next/link";
import {
  EditorialProgressBar,
  HairlineSpinner,
} from "@/components/ui/LoadingIndicator";
import { cn } from "@/lib/utils";

const INDICATOR_MODE_CLASSES = {
  inline: "inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center",
  overlay:
    "pointer-events-none absolute inset-0 flex items-center justify-center",
  trailing:
    "pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center justify-center",
};

export function LinkPendingIndicator({
  className = "",
  srLabel = "",
  delayClass = "delay-150",
  mode = "inline",
  forcePending = false,
  barInsetClass = "inset-x-1 bottom-0.5",
  barClassName = "bg-primary",
  trackClassName = "bg-primary/15",
}) {
  const { pending } = useLinkStatus();
  const isPending = forcePending || pending;
  const modeClass =
    INDICATOR_MODE_CLASSES[mode] ?? INDICATOR_MODE_CLASSES.inline;

  return (
    <>
      {mode === "bar" ? (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute flex items-center",
            barInsetClass,
            "transition-opacity ease-out",
            isPending
              ? cn("opacity-100 duration-200", delayClass)
              : "opacity-0 duration-100 delay-0",
            className
          )}
        >
          <EditorialProgressBar
            active={isPending}
            barClassName={barClassName}
            trackClassName={trackClassName}
          />
        </span>
      ) : (
        <span
          aria-hidden="true"
          className={cn(
            modeClass,
            "transition-[opacity,transform,scale] ease-out motion-reduce:transition-opacity motion-reduce:scale-100",
            isPending
              ? cn("opacity-100 scale-100 duration-200", delayClass)
              : "opacity-0 scale-90 duration-100 delay-0",
            className
          )}
        >
          <HairlineSpinner className="h-3.5 w-3.5" active={isPending} />
        </span>
      )}
      {srLabel ? (
        <span className="sr-only" role="status" aria-live="polite">
          {isPending ? srLabel : ""}
        </span>
      ) : null}
    </>
  );
}

export function PendingLinkContent({
  children,
  pendingLabel = "",
  mode = "overlay",
  delayClass = "delay-100",
  className = "",
  forcePending = false,
  dimChildrenClass,
  barInsetClass = "inset-x-1 bottom-0.5",
  barClassName = "bg-primary",
  trackClassName = "bg-primary/15",
}) {
  const { pending } = useLinkStatus();
  const isPending = forcePending || pending;
  const resolvedDimClass =
    dimChildrenClass ?? (mode === "bar" ? "opacity-65" : "opacity-35");

  if (mode === "inline") {
    return (
      <span
        className={cn(
          "inline-flex items-center justify-center gap-1.5",
          className
        )}
      >
        <span>{children}</span>
        <LinkPendingIndicator
          mode="inline"
          delayClass={delayClass}
          srLabel={pendingLabel}
          forcePending={forcePending}
        />
      </span>
    );
  }

  const indicatorMode =
    mode === "bar" || mode === "trailing" ? mode : "overlay";

  return (
    <span
      className={cn(
        "relative inline-flex items-center justify-center",
        className
      )}
    >
      <span
        className={cn(
          "inline-flex items-center justify-center gap-1.5 transition-opacity ease-out",
          isPending
            ? cn(resolvedDimClass, "duration-200", delayClass)
            : "opacity-100 duration-100 delay-0"
        )}
      >
        {children}
      </span>
      <LinkPendingIndicator
        mode={indicatorMode}
        delayClass={delayClass}
        srLabel={pendingLabel}
        forcePending={forcePending}
        barInsetClass={barInsetClass}
        barClassName={barClassName}
        trackClassName={trackClassName}
      />
    </span>
  );
}
