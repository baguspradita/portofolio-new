import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { cn } from "@/lib/utils";

const VARIANT_STYLES = {
  success:
    "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/90 dark:text-emerald-200",
  error:
    "border-red-300 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/90 dark:text-red-200",
  info: "border-border bg-muted/70 text-foreground dark:bg-muted/40 dark:text-foreground",
};

const VARIANT_ICONS = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
};

export default function StatusBanner({
  variant = "info",
  message,
  className,
  children,
}) {
  if (!message && !children) {
    return null;
  }

  const normalizedVariant = VARIANT_STYLES[variant] ? variant : "info";
  const Icon = VARIANT_ICONS[normalizedVariant];
  const isError = normalizedVariant === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      aria-live={isError ? undefined : "polite"}
      className={cn(
        "flex items-start gap-2.5 rounded-md border px-3.5 py-2.5 text-sm leading-relaxed",
        VARIANT_STYLES[normalizedVariant],
        className
      )}
    >
      <Icon className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
      <div className="min-w-0 flex-1 space-y-1">
        {message && <p>{message}</p>}
        {children}
      </div>
    </div>
  );
}