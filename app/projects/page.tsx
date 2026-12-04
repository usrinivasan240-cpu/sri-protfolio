import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { PageHeader } from "@/components/ui/PageHeader";
import { PageSection } from "@/components/ui/PageSection";
import { ProjectIndex } from "@/components/projects/ProjectIndex";

export const metadata: Metadata = {
  title: "Projects & Innovations",
  description: `Project index of ${profile.name} — AI and automation platforms, FoodTech products, IoT systems, hospitality and business websites.`,
  alternates: { canonical: "/projects" },
  openGraph: {
    title: `Projects & Innovations · ${profile.name}`,
    description:
      "Seven documented projects spanning AI and automation, FoodTech, IoT, hospitality, business websites and web development.",
    url: "/projects",
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects & Innovations"
        title="Seven projects. Each one documented honestly."
        description="Search and filter across AI and automation platforms, FoodTech products, IoT systems, hospitality sites and business websites."
        meta={
          <>
            <span className="rounded-full border border-line bg-surface/70 px-3 py-1 font-mono text-[0.68rem] tracking-[0.14em] text-muted uppercase">
              {projects.length} projects
            </span>
            <span className="rounded-full border border-accent/35 bg-accent/10 px-3 py-1 font-mono text-[0.68rem] tracking-[0.14em] text-accent-hover uppercase">
              Case studies included
            </span>
          </>
        }
      />

      <PageSection
        eyebrow="Index"
        title="Browse the portfolio"
        description="Every entry states what is built, what is proposed and what is still pending verification — no inflated claims."
      >
        <ProjectIndex projects={projects} />
      </PageSection>
    </>
  );
}
