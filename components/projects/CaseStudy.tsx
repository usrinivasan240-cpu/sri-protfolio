import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CircleAlert,
  ExternalLink,
  GitBranch,
  Layers,
  Wrench,
} from "@/lib/icons";
import type { Project } from "@/data/projects";
import { Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Tag } from "@/components/ui/Tag";
import { LinkButton } from "@/components/ui/Button";
import { PageSection } from "@/components/ui/PageSection";
import { cn } from "@/lib/cn";

const phaseLabel: Record<string, string> = {
  implemented: "Implemented",
  specified: "Specified architecture",
  proposed: "Proposed design",
};

const phaseTone: Record<string, "success" | "accent" | "cyan"> = {
  implemented: "success",
  specified: "accent",
  proposed: "cyan",
};

function PendingBlock({ label, note }: { label: string; note: string }) {
  return (
    <div className="rounded-lg border border-dashed border-line-strong bg-surface/40 px-5 py-4">
      <p className="font-mono text-[0.66rem] tracking-[0.16em] text-dim uppercase">{label}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{note}</p>
    </div>
  );
}

export function CaseStudy({ project }: { project: Project }) {
  const pendingNote =
    "This section is intentionally unpublished until the details have been verified.";
  const hasTech = project.technologies.length > 0;
  const hasScreens = project.screenshots.length > 0;

  return (
    <>
      {/* 01 — Overview */}
      <PageSection tone="default" className="!pt-10" eyebrow="01 · Overview" title="Project overview">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-base leading-[1.8] text-muted md:text-[0.98rem]">
              {project.overview ?? project.summary}
            </p>
            {project.overview === null ? (
              <div className="mt-5">
                <PendingBlock label="Overview pending" note={pendingNote} />
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-5">
            <dl className="divide-y divide-line rounded-xl border border-line bg-surface/60">
              <div className="flex items-center justify-between gap-4 px-5 py-4">
                <dt className="font-mono text-[0.65rem] tracking-[0.16em] text-dim uppercase">
                  Category
                </dt>
                <dd className="text-right text-sm text-text">{project.categoryLabel}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-5 py-4">
                <dt className="font-mono text-[0.65rem] tracking-[0.16em] text-dim uppercase">
                  Status
                </dt>
                <dd className="text-right text-sm text-text">{project.statusLabel}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-5 py-4">
                <dt className="font-mono text-[0.65rem] tracking-[0.16em] text-dim uppercase">
                  Index
                </dt>
                <dd className="text-right font-mono text-sm text-cyan">PROJECT {project.index}</dd>
              </div>
            </dl>
          </div>
        </div>
      </PageSection>

      {/* 02 — Problem */}
      <PageSection tone="deep" className="!pt-10" eyebrow="02 · Problem" title="Problem statement">
        {project.problem ? (
          <p className="max-w-3xl text-base leading-[1.8] text-muted">
            {project.problem}
          </p>
        ) : (
          <PendingBlock label="Problem statement pending" note={pendingNote} />
        )}
      </PageSection>

      {/* 03 — Solution */}
      <PageSection className="!pt-10" eyebrow="03 · Solution" title="Proposed solution">
        {project.solution ? (
          <p className="max-w-3xl text-base leading-[1.8] text-muted">{project.solution}</p>
        ) : (
          <PendingBlock label="Solution description pending" note={pendingNote} />
        )}
      </PageSection>

      {/* 04 — Architecture */}
      <PageSection
        tone="deep"
        className="!pt-10"
        eyebrow="04 · Architecture"
        title="System architecture"
        description={project.architectureNote ?? undefined}
      >
        {project.architecture.length > 0 ? (
          <Stagger className="grid gap-4 md:grid-cols-2" staggerDelay={0.08}>
            {project.architecture.map((layer) => (
              <StaggerItem key={layer.title} className="h-full">
                <div className="group h-full rounded-xl border border-line bg-surface/60 p-5 transition-all duration-500 hover:border-line-strong hover:bg-surface-2/60">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-semibold text-text">{layer.title}</h3>
                    <Tag tone={phaseTone[layer.phase]}>{phaseLabel[layer.phase]}</Tag>
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {layer.items.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                        <span
                          aria-hidden
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <PendingBlock label="Architecture pending" note={pendingNote} />
        )}

        {project.architecture.length > 0 ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {(["implemented", "specified", "proposed"] as const).map((phase) => {
              const count = project.architecture.filter((l) => l.phase === phase).length;
              if (count === 0) return null;
              return (
                <span
                  key={phase}
                  className="inline-flex items-center gap-2 rounded-md border border-line bg-bg/60 px-3 py-2 text-xs text-muted"
                >
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      phase === "implemented" && "bg-success",
                      phase === "specified" && "bg-accent",
                      phase === "proposed" && "bg-cyan",
                    )}
                  />
                  {phaseLabel[phase]} — {count} {count === 1 ? "layer" : "layers"}
                </span>
              );
            })}
          </div>
        ) : null}
      </PageSection>

      {/* 05 — Technologies */}
      <PageSection className="!pt-10" eyebrow="05 · Technologies" title="Technologies used">
        {hasTech ? (
          <ul className="flex flex-wrap gap-2.5">
            {project.technologies.map((tech) => (
              <li key={tech}>
                <span className="inline-flex items-center gap-2 rounded-md border border-line bg-surface/70 px-3.5 py-2 font-mono text-xs text-muted transition-colors hover:border-accent/40 hover:text-text">
                  <Wrench size={12} />
                  {tech}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <PendingBlock label="Technology list pending" note={pendingNote} />
        )}
      </PageSection>

      {/* 06 — Contribution */}
      <PageSection tone="deep" className="!pt-10" eyebrow="06 · Contribution" title="My contribution">
        {project.contribution ? (
          <p className="max-w-3xl text-base leading-[1.8] text-muted">{project.contribution}</p>
        ) : (
          <PendingBlock label="Contribution statement pending" note={pendingNote} />
        )}
      </PageSection>

      {/* 07 — Implementation status */}
      <PageSection
        className="!pt-10"
        eyebrow="07 · Status"
        title="Implementation status"
        action={<Tag tone="cyan">{project.statusLabel}</Tag>}
      >
        {project.implementationStatus ? (
          <div className="flex max-w-3xl items-start gap-3 rounded-xl border border-line bg-surface/60 p-5">
            <CircleAlert size={17} className="mt-0.5 shrink-0 text-cyan" />
            <p className="text-sm leading-relaxed text-muted">{project.implementationStatus}</p>
          </div>
        ) : (
          <PendingBlock label="Status pending" note={pendingNote} />
        )}
      </PageSection>

      {/* 08 — Screenshots */}
      <PageSection tone="deep" className="!pt-10" eyebrow="08 · Screenshots" title="Screenshots">
        {hasScreens ? (
          <div className="grid gap-5 md:grid-cols-2">
            {project.screenshots.map((shot) => (
              <figure
                key={shot.src}
                className={cn(
                  "overflow-hidden rounded-xl border border-line bg-surface/60",
                  !shot.published && "border-dashed",
                )}
              >
                {shot.published ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={shot.src} alt={shot.alt} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex aspect-video items-center justify-center bg-bg/70">
                    <span className="font-mono text-[0.65rem] tracking-[0.2em] text-dim uppercase">
                      Awaiting asset
                    </span>
                  </div>
                )}
                <figcaption className="border-t border-line px-4 py-3 text-xs text-dim">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <PendingBlock
            label="Screenshots pending"
            note="Visual documentation will be added once the assets are approved for publication."
          />
        )}
      </PageSection>

      {/* 09/10 — Links */}
      <PageSection
        className="!pt-10"
        eyebrow="09 · Links"
        title="Repository & live demonstration"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-xl border border-line bg-surface/60 p-6">
            <div>
              <GitBranch size={18} className="text-accent" />
              <h3 className="mt-4 text-base font-semibold text-text">GitHub repository</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {project.repo
                  ? "Source code is available publicly."
                  : "Repository link will be published once the codebase is ready for public release."}
              </p>
            </div>
            {project.repo ? (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm text-cyan hover:underline"
              >
                Open repository <ArrowUpRight size={14} />
              </a>
            ) : (
              <span className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-dim uppercase">
                Not published
              </span>
            )}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-line bg-surface/60 p-6">
            <div>
              <ExternalLink size={18} className="text-cyan" />
              <h3 className="mt-4 text-base font-semibold text-text">Live demonstration</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {project.live
                  ? "The deployed application is publicly accessible."
                  : "No public deployment is available for this project yet."}
              </p>
            </div>
            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm text-cyan hover:underline"
              >
                Visit deployment <ArrowUpRight size={14} />
              </a>
            ) : (
              <span className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-dim uppercase">
                Not deployed publicly
              </span>
            )}
          </div>
        </div>
      </PageSection>

      {/* 11 — Outcomes */}
      <PageSection
        tone="deep"
        className="!pt-10"
        eyebrow="10 · Outcomes"
        title="Outcomes & achievements"
      >
        {project.outcomes.length > 0 ? (
          <ul className="grid gap-3 md:grid-cols-2">
            {project.outcomes.map((outcome) => (
              <li
                key={outcome}
                className="flex items-start gap-3 rounded-lg border border-line bg-surface/60 p-4 text-sm text-muted"
              >
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-success" />
                {outcome}
              </li>
            ))}
          </ul>
        ) : (
          <PendingBlock
            label="Outcomes pending"
            note="Verified results, metrics and recognitions will be listed here only once they can be substantiated."
          />
        )}
      </PageSection>

      {/* Navigation */}
      <section className="border-b border-line py-10">
        <div className="container-page flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-text"
          >
            <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1" />
            All projects
          </Link>
          <div className="flex flex-wrap gap-2">
            {project.tags.slice(0, 5).map((tag) => (
              <span
                key={tag}
                className="rounded border border-line bg-surface/60 px-2 py-1 font-mono text-[0.63rem] text-dim"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function ProjectPrevNext({
  prev,
  next,
}: {
  prev: { slug: string; name: string } | null;
  next: { slug: string; name: string } | null;
}) {
  return (
    <section className="border-b border-line py-10">
      <div className="container-page grid gap-4 sm:grid-cols-2">
        {prev ? (
          <Link
            href={`/projects/${prev.slug}`}
            className="group rounded-xl border border-line bg-surface/50 p-5 transition-all hover:border-line-strong"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[0.65rem] tracking-[0.16em] text-dim uppercase">
              <ArrowLeft size={12} /> Previous
            </span>
            <p className="mt-2 text-base font-medium text-text group-hover:text-cyan">
              {prev.name}
            </p>
          </Link>
        ) : (
          <span aria-hidden className="hidden sm:block" />
        )}
        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className="group rounded-xl border border-line bg-surface/50 p-5 text-right transition-all hover:border-line-strong sm:col-start-2"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[0.65rem] tracking-[0.16em] text-dim uppercase">
              Next <ArrowRight size={12} />
            </span>
            <p className="mt-2 text-base font-medium text-text group-hover:text-cyan">
              {next.name}
            </p>
          </Link>
        ) : null}
      </div>
    </section>
  );
}

export function CaseStudyCta({ slug }: { slug: string }) {
  return (
    <section className="border-b border-line py-14">
      <div className="container-page flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="eyebrow mb-2">Related</p>
          <p className="max-w-md text-sm text-muted">
            Explore the rest of the portfolio, or get in touch about this project.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <LinkButton href="/projects" variant="outline">
            <Layers size={15} />
            Project index
          </LinkButton>
          <LinkButton href="/contact">Contact me</LinkButton>
        </div>
      </div>
      <span className="sr-only">Reference: {slug}</span>
    </section>
  );
}
