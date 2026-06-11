"use client";

import { cn } from "@/lib/utils";

export function Spotlight({ className }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className={cn(
          "absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full",
          "bg-primary-500/20 blur-[120px]",
          "animate-[pulse_8s_ease-in-out_infinite]",
          className
        )}
      />
      <div
        className={cn(
          "absolute top-1/2 -right-40 h-[400px] w-[400px] rounded-full",
          "bg-violet-500/15 blur-[100px]",
          "animate-[pulse_10s_ease-in-out_infinite_1s]"
        )}
      />
      <div
        className={cn(
          "absolute -bottom-20 left-1/3 h-[300px] w-[300px] rounded-full",
          "bg-purple-500/10 blur-[80px]",
          "animate-[pulse_12s_ease-in-out_infinite_2s]"
        )}
      />
    </div>
  );
}