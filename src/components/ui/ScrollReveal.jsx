"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const HIDDEN_DIRECTION_CLASSES = {
  up: "opacity-0 translate-y-3",
  down: "opacity-0 -translate-y-3",
  left: "opacity-0 translate-x-3",
  right: "opacity-0 -translate-x-3",
};

export function ScrollReveal({
  children,
  className,
  direction = "up",
  delay = 0,
}) {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element || isVisible) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof IntersectionObserver !== "function") {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 0);
      return () => clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const passedAboveViewport =
            entry.boundingClientRect.top < (entry.rootBounds?.top ?? 0);
          if (entry.isIntersecting || passedAboveViewport) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        rootMargin: "-40px 0px",
        threshold: 0.05,
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [isVisible]);

  const hiddenClass =
    HIDDEN_DIRECTION_CLASSES[direction] ?? HIDDEN_DIRECTION_CLASSES.up;

  return (
    <div
      ref={containerRef}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
      className={cn(
        "transition-[opacity,translate,transform] duration-300 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-x-0 motion-reduce:translate-y-0",
        isVisible ? "opacity-100 translate-x-0 translate-y-0" : hiddenClass,
        className
      )}
    >
      {children}
    </div>
  );
}