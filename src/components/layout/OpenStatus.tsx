"use client";

import type { OperatingConfig } from "@/types";
import { resolveOpenStatus } from "@/lib/schedule";
import { useHasMounted, useNow } from "@/lib/use-now";
import { cn } from "@/lib/format";

export function OpenStatusBadge({
  config,
  className,
  showDetail = true,
}: {
  config: OperatingConfig;
  className?: string;
  showDetail?: boolean;
}) {
  const mounted = useHasMounted();
  const now = useNow();
  const status = mounted
    ? resolveOpenStatus(config, new Date(now))
    : null;

  if (!status) {
    return (
      <span className={cn("inline-flex items-center gap-2 text-sm", className)}>
        <span className="size-2 bg-[var(--color-muted)]" aria-hidden />
        Checking hours…
      </span>
    );
  }

  return (
    <span
      className={cn("inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-sm", className)}
      role="status"
      aria-live="polite"
    >
      <span
        className={cn(
          "size-2 shrink-0",
          status.isOpen ? "bg-emerald-500" : "bg-stone-400",
        )}
        aria-hidden
      />
      <strong className="font-semibold">{status.label}</strong>
      {showDetail && (
        <span className="text-[var(--color-muted)]">{status.detail}</span>
      )}
    </span>
  );
}
