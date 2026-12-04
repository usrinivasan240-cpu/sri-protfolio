import Link from "next/link";
import { ArrowRight, Microscope } from "lucide-react";
import { researchInterests } from "@/data/research";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ResearchSnapshot() {
  return (
    <section className="section-pad relative border-b border-line bg-bg-deep">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-[300px] w-[700px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
      />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Research & Innovation"
          title="Where my curiosity is pointed"
          description="Long-term interest areas that connect applied engineering with real product problems — from AI-assisted food redistribution to business automation and live IoT dashboards."
          action={
            <Link
              href="/research"
              className="group inline-flex items-center gap-2 rounded-md border border-line-strong px-4 py-2.5 text-sm text-text transition-all hover:border-accent hover:bg-accent/10"
            >
              Research profile
              <ArrowRight
                aria-hidden
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          }
        />

        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.06}>
          {researchInterests.map((interest) => (
            <StaggerItem key={interest.id} className="h-full">
              <div className="group h-full rounded-xl border border-line bg-surface/50 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-cyan/40">
                <div className="flex items-center justify-between">
                  <span className="text-cyan">
                    <Microscope aria-hidden size={17} strokeWidth={1.6} />
                  </span>
                  <span className="font-mono text-[0.6rem] tracking-[0.18em] text-dim uppercase">
                    {interest.relatedProjects.length} linked
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold text-text">{interest.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{interest.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.1}>
          <p className="mt-6 text-xs text-dim">
            Publications and formal research output will be listed only when verified.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
