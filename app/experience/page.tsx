import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { experiences, experienceNote, type ExperienceKind } from "@/data/experience";
import { PageHeader } from "@/components/ui/PageHeader";
import { PageSection } from "@/components/ui/PageSection";
import { EmptyState } from "@/components/ui/EmptyState";
import { Timeline, TimelineSkeleton } from "@/components/ui/Timeline";
import { Tag } from "@/components/ui/Tag";
import { Briefcase, GitBranch, Microscope, Rocket, Terminal, Workflow } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Experience",
  description: `Internships, research contributions, freelance work and technical leadership experience of ${profile.name}.`,
  alternates: { canonical: "/experience" },
};

const kindMeta: Record<ExperienceKind, { label: string; icon: typeof Briefcase }> = {
  internship: { label: "Internship", icon: Briefcase },
  research: { label: "Research", icon: Microscope },
  freelance: { label: "Freelance", icon: GitBranch },
  "technical-leadership": { label: "Technical leadership", icon: Terminal },
  startup: { label: "Startup & product", icon: Rocket },
};

const planned = [
  {
    kind: "internship" as const,
    title: "Internships",
    text: "Industry or research internships with a clear scope, mentor and outcome.",
  },
  {
    kind: "research" as const,
    title: "Research contributions",
    text: "Assisted studies, literature work and experimental contributions in AI and automation research.",
  },
  {
    kind: "freelance" as const,
    title: "Freelance projects",
    text: "Client-delivered builds with agreed scope, timeline and handover.",
  },
  {
    kind: "technical-leadership" as const,
    title: "Technical leadership",
    text: "Team roles in hackathons, clubs and engineering projects.",
  },
  {
    kind: "startup" as const,
    title: "Startup & product work",
    text: "Product development roles, including AutoHub Solutions engagements.",
  },
];

export default function ExperiencePage() {
  const hasExperience = experiences.length > 0;

  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title="Internships, research & technical leadership"
        description={experienceNote}
        meta={<Tag tone={hasExperience ? "cyan" : "neutral"}>
          {hasExperience ? `${experiences.length} records published` : "Awaiting verified records"}
        </Tag>}
      />

      <PageSection eyebrow="Record" title="Experience timeline">
        {hasExperience ? (
          <Timeline
            items={experiences.map((exp) => ({
              id: exp.id,
              period: exp.end ? `${exp.start} — ${exp.end}` : `${exp.start} — present`,
              title: exp.role,
              organisation: exp.organisation,
              meta: kindMeta[exp.kind].label,
              description: exp.summary,
              bullets: exp.highlights,
            }))}
          />
        ) : (
          <TimelineSkeleton note={experienceNote} />
        )}
      </PageSection>

      <PageSection tone="deep" eyebrow="Categories" title="What will appear here">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {planned.map((item) => {
            const Icon = kindMeta[item.kind].icon;
            return (
              <div
                key={item.title}
                className="group rounded-xl border border-dashed border-line-strong bg-surface/40 p-6 transition-all duration-500 hover:border-solid hover:border-accent/40 hover:bg-surface/60"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-bg text-dim transition-colors group-hover:text-accent">
                  <Icon size={17} />
                </span>
                <h3 className="mt-4 text-base font-semibold text-text">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                <p className="mt-4 font-mono text-[0.62rem] tracking-[0.16em] text-dim uppercase">
                  Not yet published
                </p>
              </div>
            );
          })}
        </div>
      </PageSection>

      <PageSection eyebrow="Note" title="Why this section is empty">
        <div className="max-w-3xl">
          <EmptyState
            title="No verified experience records yet"
            description={`${profile.name} has chosen not to publish unverified experience entries. This page will be populated with internships, research contributions, freelance work and technical leadership roles as they are confirmed.`}
            icon={<Workflow size={18} strokeWidth={1.6} />}
          />
        </div>
      </PageSection>
    </>
  );
}
