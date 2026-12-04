import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Project } from "@/data/projects";
import { Tag } from "@/components/ui/Tag";

const statusTone: Record<string, "accent" | "cyan" | "neutral" | "success"> = {
  deployed: "success",
  "in-development": "accent",
  prototype: "accent",
  research: "cyan",
  concept: "cyan",
  "details-pending": "neutral",
};

export function ProjectCard({ project, className }: { project: Project; className?: string }) {
  const isPending = project.status === "details-pending";

  return (
    <article
      className={cn(
        "border-glow group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface/70 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-line-strong hover:bg-surface-2/80",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(400px_circle_at_15%_0%,rgba(44,107,255,0.16),transparent_65%)]"
      />

      <div className="relative flex flex-1 flex-col p-6 md:p-7">
        <div className="flex items-start justify-between gap-4">
          <span className="font-display text-3xl leading-none font-semibold text-line-strong transition-colors duration-500 group-hover:text-accent/70">
            {project.index}
          </span>
          <Tag tone={statusTone[project.status] ?? "neutral"}>{project.statusLabel}</Tag>
        </div>

        <div className="mt-6">
          <p className="font-mono text-[0.65rem] tracking-[0.18em] text-dim uppercase">
            {project.categoryLabel}
          </p>
          <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-text">
            {project.name}
          </h3>
          <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
        </div>

        <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>

        {project.tags.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="rounded border border-line bg-bg/60 px-2 py-1 font-mono text-[0.63rem] text-dim"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 4 && (
              <span className="rounded border border-line bg-bg/60 px-2 py-1 font-mono text-[0.63rem] text-dim">
                +{project.tags.length - 4}
              </span>
            )}
          </div>
        )}

        <div className="mt-6 flex items-center justify-between border-t border-line-soft pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-text transition-colors group-hover:text-cyan"
            aria-label={`Open case study: ${project.name}`}
          >
            {isPending ? "View details" : "Case study"}
            <ArrowUpRight
              aria-hidden
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[0.65rem] tracking-[0.14em] text-cyan uppercase transition-opacity hover:opacity-70"
            >
              Live ↗
            </a>
          ) : (
            <span className="font-mono text-[0.65rem] tracking-[0.14em] text-dim uppercase">
              {project.repo ? "Repository" : "—"}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
