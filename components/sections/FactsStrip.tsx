import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillSummary } from "@/data/skills";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";

const facts = [
  { value: profile.cgpa, label: "Current CGPA" },
  { value: String(projects.length), label: "Documented projects" },
  { value: profile.graduationYear, label: "Expected graduation" },
  { value: String(skillSummary.length), label: "Skills with evidence" },
];

export function FactsStrip() {
  return (
    <section className="border-b border-line bg-bg">
      <div className="container-page">
        <Stagger className="grid grid-cols-2 divide-x divide-y divide-line border-x border-line md:grid-cols-4 md:divide-y-0" staggerDelay={0.08}>
          {facts.map((fact) => (
            <StaggerItem key={fact.label} className="px-5 py-8 md:px-7 md:py-10">
              <p className="font-display text-3xl font-semibold tracking-tight text-text md:text-4xl">
                {fact.value}
              </p>
              <p className="mt-2 font-mono text-[0.65rem] tracking-[0.18em] text-dim uppercase">
                {fact.label}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal delay={0.2}>
          <p className="py-4 text-center text-[0.7rem] text-dim">
            Figures above are factual profile data — no fabricated metrics are used anywhere on
            this site.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
