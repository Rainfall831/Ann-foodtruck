import { cn } from "@/lib/format";

export function Badge({
  children,
  tone = "default",
  className,
}: {
  children: React.ReactNode;
  tone?: "default" | "accent" | "success" | "danger" | "muted";
  className?: string;
}) {
  const tones = {
    default: "bg-[var(--color-ink)] text-[var(--color-paper)]",
    accent: "bg-[var(--color-accent)] text-white",
    success: "bg-emerald-800 text-white",
    danger: "bg-stone-500 text-white",
    muted: "bg-[var(--color-wash)] text-[var(--color-ink)]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
