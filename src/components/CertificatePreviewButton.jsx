"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { EditorialProgressBar } from "@/components/ui/LoadingIndicator";
import { cn, formatTemplate, getSafeMediaUrl } from "@/lib/utils";
import { ExternalLink, FileCheck2, X } from "lucide-react";

function isPdfUrl(url) {
  if (typeof url !== "string") return false;
  return url.split("?")[0].split("#")[0].toLowerCase().endsWith(".pdf");
}

const SKIP_INERT_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT"]);

export default function CertificatePreviewButton({
  title,
  issuer,
  period,
  certificateUrl,
  ui,
}) {
  const previewUi = ui ?? {};
  const safeUrl = getSafeMediaUrl(certificateUrl);
  const isPdf = isPdfUrl(safeUrl);
  const [open, setOpen] = useState(false);
  const [mediaStatus, setMediaStatus] = useState("loading");
  const triggerRef = useRef(null);
  const backdropRef = useRef(null);
  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const imgRef = useRef(null);
  const shouldRestoreFocusRef = useRef(false);
  const headingId = useId();

  useEffect(() => {
    if (!open) return;

    const triggerButton = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const backdropEl = backdropRef.current;
    const inertElements = [];
    for (const child of Array.from(document.body.children)) {
      if (
        !(child instanceof HTMLElement) ||
        child === backdropEl ||
        SKIP_INERT_TAGS.has(child.tagName) ||
        child.inert
      ) {
        continue;
      }
      child.inert = true;
      inertElements.push(child);
    }

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        shouldRestoreFocusRef.current = true;
        setOpen(false);
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (!dialogRef.current.contains(document.activeElement)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        } else if (event.shiftKey && document.activeElement === first) {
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
      // Remove inert before returning focus so triggerRef is focusable again.
      for (const element of inertElements) {
        element.inert = false;
      }
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (shouldRestoreFocusRef.current) {
        shouldRestoreFocusRef.current = false;
        if (triggerButton?.isConnected) {
          triggerButton.focus();
        }
      }
    };
  }, [open]);

  useEffect(() => {
    if (!open || isPdf) return;
    const img = imgRef.current;
    if (!img || !img.complete) return;

    const timer = setTimeout(() => {
      const currentImg = imgRef.current;
      if (!currentImg || !currentImg.complete) return;
      setMediaStatus(currentImg.naturalWidth > 0 ? "loaded" : "error");
    }, 0);

    return () => clearTimeout(timer);
  }, [open, isPdf, safeUrl]);

  if (!safeUrl) {
    return null;
  }

  const certificateTitle = title ?? "";

  const handleOpen = () => {
    shouldRestoreFocusRef.current = false;
    setMediaStatus("loading");
    setOpen(true);
  };

  const handleClose = () => {
    shouldRestoreFocusRef.current = true;
    setOpen(false);
  };

  return (
    <>
      <Button
        ref={triggerRef}
        type="button"
        variant="outline"
        size="sm"
        onClick={handleOpen}
      >
        <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{previewUi.viewCertificate ?? "View Certificate"}</span>
      </Button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={backdropRef}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-background/85 p-4"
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
                  aria-label={previewUi.closeAriaLabel ?? "Close"}
                  onClick={handleClose}
                  className="shrink-0"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>

              <div className="relative p-4 sm:p-6 overflow-auto bg-muted/30 flex items-center justify-center min-h-[280px] sm:min-h-[360px]">
                {mediaStatus !== "error" && (
                  <div
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-0 z-10 flex items-center justify-center bg-background/85 p-4 text-center transition-opacity duration-300 ease-out motion-reduce:transition-none",
                      mediaStatus === "loading"
                        ? "opacity-100"
                        : "opacity-0 pointer-events-none"
                    )}
                  >
                    <div className="flex flex-col items-center gap-2.5 rounded-md border border-border bg-card/95 px-5 py-3.5">
                      <EditorialProgressBar
                        active={mediaStatus === "loading"}
                        className="w-28"
                      />
                      <span className="text-xs font-medium text-foreground">
                        {previewUi.loading ?? "Loading..."}
                      </span>
                    </div>
                  </div>
                )}

                <span className="sr-only" role="status" aria-live="polite">
                  {mediaStatus === "loading" ? (previewUi.loading ?? "") : ""}
                </span>

                {mediaStatus === "error" ? (
                  <div
                    role="alert"
                    className="flex flex-col items-center justify-center gap-3 rounded-md border border-border bg-card px-6 py-8 text-center max-w-sm"
                  >
                    <p className="text-sm font-medium text-foreground">
                      {previewUi.loadError ?? ""}
                    </p>
                    <Button size="sm" asChild>
                      <a href={safeUrl} target="_blank" rel="noopener noreferrer">
                        <span>{previewUi.openOriginal ?? "Open Original"}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </Button>
                  </div>
                ) : isPdf ? (
                  <iframe
                    src={safeUrl}
                    title={formatTemplate(
                      previewUi.iframeTitleTemplate ?? "{title}",
                      {
                        title: certificateTitle,
                      }
                    )}
                    onLoad={() => setMediaStatus("loaded")}
                    onError={() => setMediaStatus("error")}
                    className={cn(
                      "w-full h-[65vh] rounded border border-border bg-background transition-[opacity,scale] duration-300 ease-out motion-reduce:transition-none motion-reduce:scale-100",
                      mediaStatus === "loaded"
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-[0.99]"
                    )}
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    ref={imgRef}
                    src={safeUrl}
                    alt={formatTemplate(
                      previewUi.imageAltTemplate ?? "{title}",
                      {
                        title: certificateTitle,
                      }
                    )}
                    decoding="async"
                    onLoad={() => setMediaStatus("loaded")}
                    onError={() => setMediaStatus("error")}
                    className={cn(
                      "w-full h-auto max-h-[65vh] object-contain rounded border border-border bg-background transition-[opacity,scale] duration-300 ease-out motion-reduce:transition-none motion-reduce:scale-100",
                      mediaStatus === "loaded"
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-[0.99]"
                    )}
                  />
                )}
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border px-4 py-3 sm:px-6">
                <Button variant="outline" size="sm" asChild>
                  <a href={safeUrl} target="_blank" rel="noopener noreferrer">
                    <span>{previewUi.openOriginal ?? "Open Original"}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </Button>
                <Button type="button" size="sm" onClick={handleClose}>
                  {previewUi.close ?? "Close"}
                </Button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
