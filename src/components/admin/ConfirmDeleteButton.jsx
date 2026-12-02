"use client";

import { useActionState, useEffect, useId, useRef, useState } from "react";
import { Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import StatusBanner from "@/components/admin/StatusBanner";

export default function ConfirmDeleteButton({
  itemId,
  itemLabel,
  action,
  onResult,
  warningText,
  compact = false,
  buttonText = "Delete",
}) {
  const [open, setOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const triggerRef = useRef(null);
  const cancelRef = useRef(null);
  const titleId = useId();
  const descId = useId();

  const [, formAction, isPending] = useActionState(
    async (prevState, formData) => {
      const result = await action(prevState, formData);
      if (result?.ok) {
        setErrorMessage("");
        setOpen(false);
        onResult?.(result);
      } else {
        setErrorMessage(
          result?.message || "Unable to delete this item. Please try again."
        );
      }
      return result;
    },
    null
  );

  function closeDialog() {
    if (isPending) {
      return;
    }
    setOpen(false);
    setErrorMessage("");
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }

  useEffect(() => {
    if (!open) {
      return;
    }

    cancelRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        if (!isPending) {
          setOpen(false);
          setErrorMessage("");
          requestAnimationFrame(() => {
            triggerRef.current?.focus();
          });
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, isPending]);

  return (
    <>
      {compact ? (
        <button
          ref={triggerRef}
          type="button"
          onClick={() => {
            setErrorMessage("");
            setOpen(true);
          }}
          aria-label={`Delete ${itemLabel}`}
          className="inline-flex min-h-[44px] min-w-[44px] md:min-h-6 md:min-w-6 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      ) : (
        <Button
          ref={triggerRef}
          type="button"
          variant="outline"
          size="sm"
          aria-label={`Delete ${itemLabel}`}
          onClick={() => {
            setErrorMessage("");
            setOpen(true);
          }}
          className="text-red-700 hover:bg-red-50 hover:text-red-900 dark:text-red-400 dark:hover:bg-red-950/60 dark:hover:text-red-200"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{buttonText}</span>
        </Button>
      )}

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4"
          role="presentation"
          onClick={closeDialog}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descId}
            className="w-full max-w-md rounded-md border border-border bg-card p-6 text-card-foreground space-y-4"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="space-y-2">
              <h2 id={titleId} className="text-base font-semibold">
                Confirm deletion
              </h2>
              <p id={descId} className="text-sm text-muted-foreground leading-relaxed">
                Delete <span className="font-medium text-foreground">{itemLabel}</span>? This action cannot be undone.
              </p>
              {warningText && (
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {warningText}
                </p>
              )}
            </div>

            <StatusBanner variant="error" message={errorMessage} />

            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button
                ref={cancelRef}
                type="button"
                variant="outline"
                onClick={closeDialog}
                disabled={isPending}
              >
                Cancel
              </Button>
              <form action={formAction}>
                <input type="hidden" name="id" value={itemId} />
                <Button
                  type="submit"
                  variant="destructive"
                  className="w-full sm:w-auto"
                  disabled={isPending}
                  aria-busy={isPending}
                >
                  {isPending ? "Deleting..." : "Confirm Delete"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}