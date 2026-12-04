import { cn } from "@/lib/cn";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { ScrollLine } from "@/components/animations/ScrollLine";

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  organisation: string;
  meta?: string;
  description?: string;
  bullets?: string[];
}

interface TimelineProps {
  items: TimelineItem[];
  className?: string;
}

export function Timeline({ items, className }: TimelineProps) {
  if (items.length === 0) return null;

  return (
    <div className={cn("relative pl-6 md:pl-10", className)}>
      <ScrollLine className="left-1 md:left-2" />
      <Stagger className="space-y-6" staggerDelay={0.1}>
        {items.map((item) => (
          <StaggerItem key={item.id} className="relative">
            <span
              aria-hidden
              className="absolute top-6 -left-6 h-3 w-3 rounded-full border-2 border-accent bg-bg md:-left-10"
            />
            <div className="rounded-xl border border-line bg-surface/60 p-5 transition-all duration-500 hover:border-line-strong hover:bg-surface-2/60 md:p-6">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="font-mono text-[0.68rem] tracking-[0.16em] text-cyan uppercase">
                  {item.period}
                </span>
                {item.meta ? (
                  <span className="font-mono text-[0.68rem] tracking-[0.14em] text-dim uppercase">
                    {item.meta}
                  </span>
                ) : null}
              </div>
              <h3 className="mt-2 text-lg font-semibold tracking-tight text-text">{item.title}</h3>
              <p className="mt-0.5 text-sm text-muted">{item.organisation}</p>
              {item.description ? (
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
              ) : null}
              {item.bullets && item.bullets.length > 0 ? (
                <ul className="mt-4 space-y-2">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-sm text-muted">
                      <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}

export function TimelineSkeleton({ note }: { note: string }) {
  return (
    <Reveal>
      <div className="relative pl-6 md:pl-10">
        <div
          aria-hidden
          className="absolute top-0 bottom-0 left-1 w-px bg-gradient-to-b from-line to-transparent md:left-2"
        />
        <div className="rounded-xl border border-dashed border-line-strong bg-surface/40 p-6">
          <p className="text-sm leading-relaxed text-muted">{note}</p>
        </div>
      </div>
    </Reveal>
  );
}
