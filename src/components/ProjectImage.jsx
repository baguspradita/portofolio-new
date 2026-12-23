"use client";

import { useEffect, useRef, useState } from "react";
import { EditorialProgressBar } from "@/components/ui/LoadingIndicator";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

const LOADING_BAR_DELAY_MS = 120;
// tailwind-merge keeps both h-full and aspect-*, so skip default h-full when callers control aspect ratio
const ASPECT_UTILITY_PATTERN = /(?:^|\s)(?:[a-z0-9-]+:)*aspect-/;

function ProjectImageInner({
  src,
  alt,
  width,
  height,
  className,
  containerClassName,
  loading,
  fetchPriority,
  errorText,
}) {
  const isHighPriority = fetchPriority === "high";
  const [loadState, setLoadState] = useState(() => ({
    status: isHighPriority ? "loaded" : "loading",
    wasCached: isHighPriority,
  }));
  const [showLoadingBar, setShowLoadingBar] = useState(false);
  const imgRef = useRef(null);
  const wasCachedRef = useRef(isHighPriority);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;

    if (img.complete) {
      wasCachedRef.current = img.naturalWidth > 0;
      const timer = setTimeout(() => {
        const currentImg = imgRef.current;
        if (!currentImg || !currentImg.complete) return;
        const loadedOk = currentImg.naturalWidth > 0;
        if (isHighPriority && loadedOk) return;
        setLoadState({
          status: loadedOk ? "loaded" : "error",
          wasCached: loadedOk,
        });
      }, 0);

      return () => clearTimeout(timer);
    }

    if (isHighPriority) return;

    const barTimer = setTimeout(() => {
      setShowLoadingBar(true);
    }, LOADING_BAR_DELAY_MS);

    return () => clearTimeout(barTimer);
  }, [isHighPriority]);

  const { status, wasCached } = loadState;
  const hasAspectClass =
    typeof containerClassName === "string" &&
    ASPECT_UTILITY_PATTERN.test(containerClassName);

  if (status === "error") {
    return (
      <div
        className={cn(
          "relative flex w-full flex-col items-center justify-center gap-2 bg-muted/40 p-4 text-center",
          !hasAspectClass && "h-full",
          containerClassName
        )}
      >
        <ImageOff
          className="h-5 w-5 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        {errorText ? (
          <p className="max-w-xs text-xs font-medium text-muted-foreground">
            {errorText}
          </p>
        ) : null}
      </div>
    );
  }

  const isLoading = status === "loading";
  const isLoaded = status === "loaded";

  return (
    <div
      className={cn(
        "relative w-full",
        !hasAspectClass && "h-full",
        containerClassName
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        onLoad={() =>
          setLoadState((prev) => ({
            status: "loaded",
            wasCached: prev.wasCached || wasCachedRef.current,
          }))
        }
        onError={() => setLoadState({ status: "error", wasCached: false })}
        className={cn(
          wasCached
            ? "transition-none"
            : "transition-[opacity,scale] duration-300 ease-out motion-reduce:transition-none motion-reduce:scale-100",
          isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-[1.01]",
          className
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 flex items-center justify-center bg-muted/40",
          wasCached
            ? "transition-none"
            : "transition-opacity duration-300 ease-out motion-reduce:transition-none",
          isLoading ? "opacity-100" : "opacity-0"
        )}
      >
        <div
          className={cn(
            "transition-opacity duration-200 ease-out motion-reduce:transition-none",
            isLoading && showLoadingBar ? "opacity-100" : "opacity-0"
          )}
        >
          <EditorialProgressBar
            active={isLoading && showLoadingBar}
            className="w-16"
            trackClassName="bg-border"
            barClassName="bg-primary/70"
          />
        </div>
      </div>
    </div>
  );
}

export default function ProjectImage({
  src,
  alt = "",
  width,
  height,
  className = "",
  containerClassName = "",
  loading,
  fetchPriority,
  errorText = "",
}) {
  if (!src) {
    return null;
  }

  return (
    <ProjectImageInner
      key={src}
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      containerClassName={containerClassName}
      loading={loading}
      fetchPriority={fetchPriority}
      errorText={errorText}
    />
  );
}
