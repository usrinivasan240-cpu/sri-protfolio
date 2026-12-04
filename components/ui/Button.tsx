import Link from "next/link";
import { cn } from "@/lib/cn";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost" | "cyan";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-white hover:bg-accent-hover shadow-[0_8px_30px_-12px_rgba(44,107,255,0.9)] border border-transparent",
  outline:
    "border border-line-strong text-text hover:border-accent hover:text-white bg-surface/60 backdrop-blur-sm",
  ghost: "text-muted hover:text-text border border-transparent hover:border-line",
  cyan: "bg-cyan/10 text-cyan border border-cyan/30 hover:bg-cyan/20",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm gap-1.5",
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-12 px-6 text-[0.95rem] gap-2",
};

const base =
  "inline-flex items-center justify-center rounded-md font-medium tracking-tight transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] select-none disabled:opacity-50 disabled:pointer-events-none";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type ButtonProps = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children"> & { href?: undefined };

type LinkButtonProps = CommonProps & {
  href: string;
  external?: boolean;
  className?: string;
};

export function Button({ variant = "primary", size = "md", className, children, ...rest }: ButtonProps) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
    </button>
  );
}

export function LinkButton({
  variant = "primary",
  size = "md",
  className,
  children,
  href,
  external,
  ...rest
}: LinkButtonProps) {
  const isExternal = external ?? /^https?:\/\//.test(href);
  return (
    <Link
      href={href}
      className={cn(base, variants[variant], sizes[size], className)}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      {...rest}
    >
      {children}
    </Link>
  );
}
