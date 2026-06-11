"use client";

import { cn } from "@/lib/utils";

export function Marquee({ children, className, reverse = false, pauseOnHover = true }) {
  return (
    <div className={cn("overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max animate-[marquee_30s_linear_infinite]",
          reverse && "animate-[marquee-reverse_30s_linear_infinite]",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        <div className="flex shrink-0 gap-4 pr-4">{children}</div>
        <div className="flex shrink-0 gap-4 pr-4" aria-hidden="true">
          {children}
        </div>
      </div>
      <style jsx>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes marquee-reverse {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}