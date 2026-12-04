import { cn } from "@/lib/cn";
import { Reveal } from "@/components/animations/Reveal";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  meta?: React.ReactNode;
  className?: string;
}

export function PageHeader({ eyebrow, title, description, meta, className }: PageHeaderProps) {
  return (
    <header
      className={cn(
        "relative overflow-hidden border-b border-line bg-bg-deep pt-32 pb-14 md:pt-40 md:pb-20",
        className,
      )}
    >
      <div
        aria-hidden
        className="grid-bg pointer-events-none absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[320px] w-[720px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]"
      />
      <div className="container-page relative">
        <Reveal>
          <p className="eyebrow mb-4">{eyebrow}</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] text-text sm:text-5xl md:text-6xl">
            {title}
          </h1>
        </Reveal>
        {description ? (
          <Reveal delay={0.12}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
              {description}
            </p>
          </Reveal>
        ) : null}
        {meta ? (
          <Reveal delay={0.18}>
            <div className="mt-7 flex flex-wrap items-center gap-3">{meta}</div>
          </Reveal>
        ) : null}
      </div>
    </header>
  );
}
