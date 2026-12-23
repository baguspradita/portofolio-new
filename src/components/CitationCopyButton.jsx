"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { HairlineSpinner } from "@/components/ui/LoadingIndicator";
import { cn } from "@/lib/utils";
import { Check, Copy } from "lucide-react";

const COPY_RESET_DELAY_MS = 2500;

export default function CitationCopyButton({
  citationText,
  ui,
  className = "",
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

  const normalizedCitation =
    typeof citationText === "string" ? citationText.trim() : "";

  if (!normalizedCitation) {
    return null;
  }

  const buttonUi = ui ?? {};

  const handleCopyCitation = async () => {
    if (!normalizedCitation || isCopyingRef.current) {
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
          await navigator.clipboard.writeText(normalizedCitation);
          didCopy = true;
        }
      } catch {
        didCopy = false;
      }

      if (!didCopy) {
        let area = null;
        try {
          area = document.createElement("textarea");
          area.value = normalizedCitation;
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
  const buttonLabel = isCopying
    ? buttonUi.copyingCitation
    : copyState === "copied"
      ? buttonUi.copiedCitation
      : copyState === "error"
        ? buttonUi.copyFailedCitation
        : buttonUi.copyCitation;

  const ariaLabel = isCopying
    ? buttonUi.copyingCitation
    : copyState === "copied"
      ? buttonUi.copiedAriaLabel
      : copyState === "error"
        ? buttonUi.copyErrorAriaLabel
        : buttonUi.copyAriaLabel;

  const announcement =
    copyState === "copied"
      ? buttonUi.copiedAnnouncement
      : copyState === "error"
        ? buttonUi.copyErrorAnnouncement
        : "";

  return (
    <div className="inline-flex items-center">
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={isCopying}
        aria-busy={isCopying}
        onClick={handleCopyCitation}
        aria-label={ariaLabel}
        className={cn(
          "transition-[background-color,border-color,color,opacity] duration-200 ease-out motion-reduce:transition-none",
          className
        )}
      >
        {isCopying ? (
          <HairlineSpinner
            className="h-3.5 w-3.5 shrink-0"
            active={isCopying}
          />
        ) : copyState === "copied" ? (
          <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span>{buttonLabel}</span>
      </Button>
      <span className="sr-only" role="status" aria-live="polite">
        {announcement}
      </span>
    </div>
  );
}