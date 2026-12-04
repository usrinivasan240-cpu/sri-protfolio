"use client";

import { useMemo, useState } from "react";
import { Search, X, SearchX } from "lucide-react";
import { projectCategories, type Project, type ProjectCategory } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Stagger, StaggerItem } from "@/components/animations/Reveal";
import { cn } from "@/lib/cn";

interface ProjectIndexProps {
  projects: Project[];
}

export function ProjectIndex({ projects }: ProjectIndexProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ProjectCategory | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = category === "all" || project.category === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        project.name,
        project.subtitle,
        project.summary,
        project.categoryLabel,
        project.statusLabel,
        ...project.tags,
        ...project.technologies,
      ]
        .join(" ")
        .toLowerCase();
      return q.split(/\s+/).every((token) => haystack.includes(token));
    });
  }, [projects, query, category]);

  const hasActiveFilter = query.trim().length > 0 || category !== "all";

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search
            aria-hidden
            size={16}
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-dim"
          />
          <label htmlFor="project-search" className="sr-only">
            Search projects
          </label>
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, stack or keyword…"
            className="h-11 w-full rounded-md border border-line bg-surface/70 pr-10 pl-11 text-sm text-text placeholder:text-dim focus:border-accent focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded p-1 text-dim transition-colors hover:text-text"
            >
              <X aria-hidden size={15} />
            </button>
          ) : null}
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {projectCategories.map((item) => {
            const active = category === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategory(item.id)}
                aria-pressed={active}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 font-mono text-[0.68rem] tracking-[0.12em] uppercase transition-all duration-300",
                  active
                    ? "border-accent bg-accent/15 text-white"
                    : "border-line bg-surface/50 text-muted hover:border-line-strong hover:text-text",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <p aria-live="polite" className="mb-5 font-mono text-[0.68rem] tracking-[0.16em] text-dim uppercase">
        {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        {hasActiveFilter ? " matching filter" : ""}
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-line-strong bg-surface/40 px-6 py-16 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface-2 text-muted">
            <SearchX aria-hidden size={19} />
          </span>
          <h3 className="mt-5 text-lg font-semibold text-text">No projects match that filter</h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
            Try a different keyword, or reset the category filter to see all seven documented
            projects.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            className="mt-6 rounded-md border border-line-strong px-4 py-2 text-sm text-text transition-colors hover:border-accent hover:bg-accent/10"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <Stagger className="grid gap-5 md:grid-cols-2 xl:grid-cols-3" staggerDelay={0.07}>
          {filtered.map((project) => (
            <StaggerItem key={project.slug} className="h-full">
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </Stagger>
      )}
    </div>
  );
}
