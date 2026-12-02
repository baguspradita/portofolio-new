"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import StatusBanner from "@/components/admin/StatusBanner";

export default function AdminError({ reset }) {
  return (
    <div className="space-y-4 py-4">
      <h1 className="text-2xl font-bold tracking-tight">
        Unable to load admin view
      </h1>
      <StatusBanner
        variant="error"
        message="An unexpected error occurred while loading this page. Check your connection and try again."
      />
      <Button type="button" variant="outline" onClick={() => reset()}>
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
        <span>Try again</span>
      </Button>
    </div>
  );
}