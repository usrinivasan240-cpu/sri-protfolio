import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";

interface AvatarProps {
  size?: number;
  className?: string;
  priority?: boolean;
}

export function Avatar({ size = 48, className }: AvatarProps) {
  const photo = profile.photo;

  if (photo.src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={photo.src}
        alt={photo.alt}
        width={size}
        height={size}
        className={cn("rounded-full object-cover", className)}
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <span
      aria-label={`${profile.name} monogram — photograph pending publication`}
      role="img"
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-line-strong bg-surface-2 font-display font-semibold text-text",
        className,
      )}
      style={{ width: size, height: size, fontSize: size * 0.34 }}
    >
      <span
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(140deg,rgba(44,107,255,0.35),rgba(34,211,238,0.16))]"
      />
      <span className="relative">{profile.initials}</span>
    </span>
  );
}
