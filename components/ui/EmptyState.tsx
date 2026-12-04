import { cn } from "@/lib/cn";
import { Lock } from "lucide-react";
import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
  icon?: ReactNode;
  className?: string;
}

export function EmptyState({ title, description, action, icon, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-dashed border-line-strong bg-surface/60 p-8 text-center md:p-12",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40 [background:radial-gradient(circle_at_top,rgba(44,107,255,0.14),transparent_60%)]"
      />
      <div className="relative mx-auto flex max-w-xl flex-col items-center gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface-2 text-cyan">
          {icon ?? <Lock aria-hidden size={18} strokeWidth={1.6} />}
        </span>
        <h3 className="text-lg font-semibold text-text">{title}</h3>
        <p className="text-sm leading-relaxed text-muted">{description}</p>
        {action}
      </div>
    </div>
  );
}
