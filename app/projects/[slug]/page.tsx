import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { CaseStudy, CaseStudyCta, ProjectPrevNext } from "@/components/projects/CaseStudy";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tag } from "@/components/ui/Tag";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: `${project.name} — ${project.subtitle}`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} · ${profile.name}`,
      description: project.summary,
      url: `/projects/${project.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} · ${profile.name}`,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[index - 1] ?? null;
  const next = projects[index + 1] ?? null;

  return (
    <>
      <PageHeader
        eyebrow={`Project ${project.index} · ${project.categoryLabel}`}
        title={project.name}
        description={project.subtitle}
        meta={
          <>
            <Tag tone="cyan">{project.statusLabel}</Tag>
            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent/10 px-3.5 py-1.5 font-mono text-[0.68rem] tracking-[0.14em] text-accent-hover uppercase transition-colors hover:bg-accent/20"
              >
                Live demo ↗
              </a>
            ) : null}
            {project.repo ? (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 font-mono text-[0.68rem] tracking-[0.14em] text-muted uppercase transition-colors hover:text-text"
              >
                Repository ↗
              </a>
            ) : null}
          </>
        }
      />

      <CaseStudy project={project} />
      <CaseStudyCta slug={project.slug} />
      <ProjectPrevNext
        prev={prev ? { slug: prev.slug, name: prev.name } : null}
        next={next ? { slug: next.slug, name: next.name } : null}
      />
    </>
  );
}
