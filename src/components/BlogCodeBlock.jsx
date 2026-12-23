"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { HairlineSpinner } from "@/components/ui/LoadingIndicator";
import { Check, Copy } from "lucide-react";

const COPY_RESET_DELAY_MS = 2500;

export default function BlogCodeBlock({
  code,
  filename = "",
  language = "",
  copyLabel = "Copy code",
  copiedLabel = "Copied",
  copyFailedLabel = "Copy failed",
}) {
  const [copyState, setCopyState] = useState("idle");
  const copyTimerRef = useRef(null);
  const isCopyingRef = useRef(false);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const normalizedCode =
    typeof code === "string"
      ? code.replace(/\r\n/g, "\n").replace(/\n+$/, "")
      : "";

  if (!normalizedCode.trim()) {
    return null;
  }

  const headerLabel =
    (typeof filename === "string" && filename.trim()) ||
    (typeof language === "string" && language.trim()) ||
    "";

  const handleCopyCode = async () => {
    if (!normalizedCode || isCopyingRef.current) {
      return;
    }

    isCopyingRef.current = true;
    setCopyState("copying");
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }

    let didCopy = false;

    try {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(normalizedCode);
          didCopy = true;
        }
      } catch {
        didCopy = false;
      }

      if (!didCopy) {
        let area = null;
        try {
          area = document.createElement("textarea");
          area.value = normalizedCode;
          area.setAttribute("readonly", "");
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          didCopy = document.execCommand("copy");
        } catch {
          didCopy = false;
        } finally {
          if (area?.parentNode) {
            area.parentNode.removeChild(area);
          }
        }
      }

      if (!isMountedRef.current) {
        return;
      }

      setCopyState(didCopy ? "copied" : "error");
      copyTimerRef.current = setTimeout(() => {
        if (isMountedRef.current) {
          setCopyState("idle");
        }
      }, COPY_RESET_DELAY_MS);
    } finally {
      isCopyingRef.current = false;
    }
  };

  const isCopying = copyState === "copying";
  const buttonLabel =
    copyState === "copied"
      ? copiedLabel
      : copyState === "error"
        ? copyFailedLabel
        : copyLabel;
  const ariaLabel = headerLabel ? `${buttonLabel}: ${headerLabel}` : buttonLabel;
  const announcement =
    copyState === "copied"
      ? copiedLabel
      : copyState === "error"
        ? copyFailedLabel
        : "";

  return (
    <figure className="min-w-0 overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex min-w-0 items-center justify-between gap-3 border-b border-border bg-muted/40 px-4 py-2">
        <figcaption className="min-w-0 truncate font-mono text-xs text-muted-foreground">
          {headerLabel}
        </figcaption>
        <div className="inline-flex shrink-0 items-center">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isCopying}
            aria-busy={isCopying}
            aria-label={ariaLabel}
            onClick={handleCopyCode}
            className="font-mono text-xs transition-[background-color,border-color,color,opacity] duration-200 ease-out motion-reduce:transition-none"
          >
            {isCopying ? (
              <HairlineSpinner
                className="h-3.5 w-3.5 shrink-0"
                active={isCopying}
              />
            ) : copyState === "copied" ? (
              <Check
                className="h-3.5 w-3.5 shrink-0 text-primary"
                aria-hidden="true"
              />
            ) : (
              <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>{buttonLabel}</span>
          </Button>
          <span className="sr-only" role="status" aria-live="polite">
            {announcement}
          </span>
        </div>
      </div>
      <div className="min-w-0">
        <pre className="min-w-0 overflow-x-auto bg-muted/20 p-4 sm:p-5">
          <code
            data-language={language || undefined}
            className="block whitespace-pre font-mono text-xs leading-relaxed text-foreground"
          >
            {normalizedCode}
          </code>
        </pre>
      </div>
    </figure>
  );
}
