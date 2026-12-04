import { cn } from "@/lib/cn";

interface TagProps {
  children: React.ReactNode;
  className?: string;
  tone?: "neutral" | "accent" | "cyan" | "success";
}

const tones = {
  neutral: "border-line bg-surface-2/70 text-muted",
  accent: "border-accent/35 bg-accent/10 text-accent-hover",
  cyan: "border-cyan/30 bg-cyan/10 text-cyan",
  success: "border-success/30 bg-success/10 text-success",
};

export function Tag({ children, className, tone = "neutral" }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[0.7rem] tracking-wide",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
