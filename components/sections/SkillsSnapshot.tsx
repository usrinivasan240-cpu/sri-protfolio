import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { Stagger, StaggerItem } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const iconPaths: Record<string, string> = {
  code: "M8 6l-4 6 4 6M16 6l4 6-4 6M13 4l-2 16",
  layout: "M3 5h18v14H3zM3 10h18M9 10v9",
  server: "M4 6h16v5H4zM4 15h16v5H4zM8 8.5h.01M8 17.5h.01",
  database: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6",
  sparkles: "M12 3l1.9 4.6L18.5 9.5 13.9 11.4 12 16l-1.9-4.6L5.5 9.5l4.6-1.9zM18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z",
  cloud: "M7 18h9a4 4 0 0 0 .5-7.97A6 6 0 0 0 5 10.5 3.75 3.75 0 0 0 7 18z",
  cpu: "M7 7h10v10H7zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4",
};

function CategoryIcon({ name }: { name: string }) {
  const d = iconPaths[name] ?? iconPaths.code;
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <path d={d} />
    </svg>
  );
}

export function SkillsSnapshot() {
  const marqueeItems = skillCategories.flatMap((c) => c.items.map((i) => i.name));

  return (
    <section className="section-pad relative overflow-hidden border-b border-line">
      <div className="container-page">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Capability map"
          description="Skills are listed only where they are backed by project work or coursework — no invented proficiency ratings."
          action={
            <Link
              href="/skills"
              className="group inline-flex items-center gap-2 rounded-md border border-line-strong px-4 py-2.5 text-sm text-text transition-all hover:border-accent hover:bg-accent/10"
            >
              Full skill map
              <ArrowRight
                aria-hidden
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          }
        />

        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.07}>
          {skillCategories.map((category) => (
            <StaggerItem key={category.id} className="h-full">
              <div className="group h-full rounded-xl border border-line bg-surface/50 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-line-strong">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-bg text-accent transition-colors group-hover:text-cyan">
                    <CategoryIcon name={category.icon} />
                  </span>
                  <h3 className="text-sm font-semibold tracking-tight text-text">
                    {category.title}
                  </h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-dim">{category.description}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="rounded border border-line bg-bg/70 px-2 py-1 font-mono text-[0.63rem] text-muted transition-colors group-hover:border-line-strong"
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      <div className="relative mt-14 overflow-hidden border-y border-line bg-bg-deep py-4">
        <div className="flex w-max animate-marquee gap-10 will-change-transform">
          {[...marqueeItems, ...marqueeItems].map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] whitespace-nowrap text-dim uppercase"
            >
              <span className="h-1 w-1 rounded-full bg-accent" />
              {name}
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent" />
      </div>
    </section>
  );
}
