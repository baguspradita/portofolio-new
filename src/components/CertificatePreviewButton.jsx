"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { formatTemplate, getUiDictionary } from "@/lib/i18n/ui";
import { getSafeMediaUrl } from "@/lib/utils";
import { ExternalLink, FileCheck2, X } from "lucide-react";

function isPdfUrl(url) {
  if (typeof url !== "string") return false;
  return url.split("?")[0].split("#")[0].toLowerCase().endsWith(".pdf");
}

export default function CertificatePreviewButton({
  title,
  issuer,
  period,
  certificateUrl,
  locale = DEFAULT_LOCALE,
}) {
  const ui = getUiDictionary(locale).certificatePreview;
  const safeUrl = getSafeMediaUrl(certificateUrl);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const headingId = useId();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  if (!safeUrl) {
    return null;
  }

  const isPdf = isPdfUrl(safeUrl);
  const certificateTitle = title ?? "";

  const handleClose = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <>
      <Button
        ref={triggerRef}
        type="button"
        variant="outline"
        size="sm"
        onClick={() => setOpen(true)}
      >
        <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{ui.viewCertificate}</span>
      </Button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              handleClose();
            }
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={headingId}
            className="w-full max-w-3xl rounded-lg border border-border bg-card shadow-lg overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-border px-4 py-3 sm:px-6 sm:py-4">
              <div className="min-w-0 space-y-0.5">
                <h3
                  id={headingId}
                  className="text-sm sm:text-base font-semibold text-foreground leading-snug"
                >
                  {title}
                </h3>
                {(issuer || period) && (
                  <p className="text-xs text-muted-foreground">
                    {[issuer, period].filter(Boolean).join(" · ")}
                  </p>
                )}
              </div>
              <Button
                ref={closeButtonRef}
                type="button"
                variant="ghost"
                size="icon"
                aria-label={ui.closeAriaLabel}
                onClick={handleClose}
                className="shrink-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <div className="p-4 sm:p-6 overflow-auto bg-muted/30 flex items-center justify-center">
              {isPdf ? (
                <iframe
                  src={safeUrl}
                  title={formatTemplate(ui.iframeTitleTemplate, {
                    title: certificateTitle,
                  })}
                  className="w-full h-[65vh] rounded border border-border bg-background"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={safeUrl}
                  alt={formatTemplate(ui.imageAltTemplate, {
                    title: certificateTitle,
                  })}
                  className="w-full h-auto max-h-[65vh] object-contain rounded border border-border bg-background"
                />
              )}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border px-4 py-3 sm:px-6">
              <Button variant="outline" size="sm" asChild>
                <a href={safeUrl} target="_blank" rel="noopener noreferrer">
                  <span>{ui.openOriginal}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </Button>
              <Button type="button" size="sm" onClick={handleClose}>
                {ui.close}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
