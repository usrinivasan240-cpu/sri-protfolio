import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { skillCategories, skillSummary } from "@/data/skills";
import { PageHeader } from "@/components/ui/PageHeader";
import { PageSection } from "@/components/ui/PageSection";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Tag } from "@/components/ui/Tag";

export const metadata: Metadata = {
  title: "Technical Skills",
  description: `Technical capability map of ${profile.name} — programming languages, frontend, backend, databases, AI and automation, cloud deployment and IoT systems.`,
  alternates: { canonical: "/skills" },
};

const iconPaths: Record<string, string> = {
  code: "M8 6l-4 6 4 6M16 6l4 6-4 6M13 4l-2 16",
  layout: "M3 5h18v14H3zM3 10h18M9 10v9",
  server: "M4 6h16v5H4zM4 15h16v5H4zM8 8.5h.01M8 17.5h.01",
  database: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6",
  sparkles:
    "M12 3l1.9 4.6L18.5 9.5 13.9 11.4 12 16l-1.9-4.6L5.5 9.5l4.6-1.9zM18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z",
  cloud: "M7 18h9a4 4 0 0 0 .5-7.97A6 6 0 0 0 5 10.5 3.75 3.75 0 0 0 7 18z",
  cpu: "M7 7h10v10H7zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4",
};

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Technical Skills"
        title="What I can actually do."
        description="Every skill below is tied to coursework or shipped project work. There are no percentage bars or self-assigned mastery ratings here."
        meta={
          <>
            <Tag tone="cyan">{skillCategories.length} categories</Tag>
            <Tag tone="accent">{skillSummary.length} skills</Tag>
          </>
        }
      />

      <PageSection
        eyebrow="Capability map"
        title="Skills by category"
        description="Select evidence shows where each skill has been applied."
      >
        <div className="space-y-6">
          {skillCategories.map((category, index) => (
            <Reveal key={category.id} delay={index * 0.05}>
              <article className="group overflow-hidden rounded-xl border border-line bg-surface/50 transition-all duration-500 hover:border-line-strong">
                <header className="flex items-start gap-4 border-b border-line-soft px-6 py-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-bg text-accent transition-colors group-hover:border-accent/40 group-hover:text-cyan">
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
                      <path d={iconPaths[category.icon] ?? iconPaths.code} />
                    </svg>
                  </span>
                  <div>
                    <p className="font-mono text-[0.63rem] tracking-[0.2em] text-dim uppercase">
                      {String(index + 1).padStart(2, "0")} · {category.items.length} skills
                    </p>
                    <h2 className="mt-1 text-lg font-semibold text-text">{category.title}</h2>
                    <p className="mt-1 text-sm text-muted">{category.description}</p>
                  </div>
                </header>

                <ul className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="group/item flex flex-col gap-1.5 bg-bg px-6 py-4 transition-colors hover:bg-surface-2/60"
                    >
                      <span className="text-sm font-medium text-text">{item.name}</span>
                      {item.evidence ? (
                        <span className="text-xs leading-relaxed text-dim">{item.evidence}</span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </PageSection>

      <PageSection tone="deep" eyebrow="Principles" title="How skills are listed">
        <Stagger className="grid gap-4 md:grid-cols-3" staggerDelay={0.08}>
          {[
            {
              title: "Evidence over adjectives",
              text: "Each entry links to coursework or a project where it was actually used.",
            },
            {
              title: "No fabricated ratings",
              text: "You will not find percentage bars or “80% proficiency” claims anywhere on this site.",
            },
            {
              title: "Growing deliberately",
              text: "New skills are added only after they have been applied to something real.",
            },
          ].map((item) => (
            <StaggerItem key={item.title} className="h-full">
              <div className="h-full rounded-xl border border-line bg-surface/50 p-6">
                <h3 className="text-base font-semibold text-text">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </PageSection>
    </>
  );
}
