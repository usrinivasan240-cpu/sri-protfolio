import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProjects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeaturedProjects() {
  const featured = getFeaturedProjects();

  return (
    <section className="section-pad relative border-b border-line bg-bg-deep">
      <div
        aria-hidden
        className="grid-bg pointer-events-none absolute inset-0 opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Projects & Innovations"
          title="Selected work"
          description="Product builds, IoT systems and business websites — each documented with its architecture, status and contribution."
          action={
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-md border border-line-strong px-4 py-2.5 text-sm text-text transition-all hover:border-accent hover:bg-accent/10"
            >
              All projects
              <ArrowRight
                aria-hidden
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          }
        />

        <Stagger className="grid gap-5 md:grid-cols-2 xl:grid-cols-3" staggerDelay={0.09}>
          {featured.map((project) => (
            <StaggerItem key={project.slug} className="h-full">
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.15}>
          <div className="mt-8 rounded-xl border border-line bg-surface/50 px-5 py-4">
            <p className="text-sm text-muted">
              Seven projects are documented in total — spanning AI and automation, FoodTech, IoT,
              hospitality, business websites and web development.{" "}
              <Link
                href="/projects"
                className="text-cyan underline decoration-cyan/40 underline-offset-4 hover:decoration-cyan"
              >
                Browse the full index
              </Link>
              .
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
