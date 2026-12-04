import Link from "next/link";
import { ArrowRight, Cpu, BrainCircuit, Rocket, Code2 } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const pillars = [
  {
    icon: Code2,
    title: "Software Development",
    text: "Full-stack product engineering with Next.js, React and Firebase — from data model to deployment.",
  },
  {
    icon: BrainCircuit,
    title: "AI & Automation",
    text: "AI integrations, chatbots, WhatsApp automation and workflow automation that remove repetitive manual work.",
  },
  {
    icon: Cpu,
    title: "IoT & Smart Systems",
    text: "Sensor-driven control on ESP32 — slot detection, LED indicators and live occupancy state.",
  },
  {
    icon: Rocket,
    title: "Web & Business Sites",
    text: "Production websites for hospitality and business clients — Clouds Nest Ooty, KSB Construction and more.",
  },
];

export function AboutSnapshot() {
  return (
    <section className="section-pad relative border-b border-line">
      <div className="container-page">
        <SectionHeading
          eyebrow="About"
          title="Engineering across the stack — and beyond the screen."
          description={profile.summary}
          action={
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 rounded-md border border-line-strong px-4 py-2.5 text-sm text-text transition-all hover:border-accent hover:bg-accent/10"
            >
              Full profile
              <ArrowRight
                aria-hidden
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          }
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.08}>
              <div className="group h-full rounded-xl border border-line bg-surface/60 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-line-strong hover:bg-surface-2/70">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-bg text-accent transition-colors duration-500 group-hover:border-accent/40 group-hover:text-cyan">
                  <pillar.icon aria-hidden size={18} strokeWidth={1.7} />
                </span>
                <h3 className="mt-5 text-base font-semibold text-text">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
