import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/data/profile";
import {
  publications,
  publicationsNote,
  researchConcepts,
  researchInterests,
} from "@/data/research";
import { PageHeader } from "@/components/ui/PageHeader";
import { PageSection } from "@/components/ui/PageSection";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { EmptyState } from "@/components/ui/EmptyState";
import { Tag } from "@/components/ui/Tag";
import { ArrowUpRight, BookOpen, Microscope, Sparkles } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Research & Innovation",
  description: `Research interests of ${profile.name} — artificial intelligence, automation, IoT and smart systems, and food technology for social impact.`,
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research & Innovation"
        title="Questions I want to work on"
        description="Research interests and active concepts spanning artificial intelligence, automation, IoT smart systems and food technology for social impact."
        meta={
          <>
            <Tag tone="cyan">{researchInterests.length} interest areas</Tag>
            <Tag tone="accent">{researchConcepts.length} active concepts</Tag>
          </>
        }
      />

      <PageSection
        eyebrow="Interests"
        title="Research interests"
        description="The domains where I want to contribute long-term work — each linked to a project or concept where it is already being explored."
      >
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.07}>
          {researchInterests.map((interest, i) => (
            <StaggerItem key={interest.id} className="h-full">
              <div className="group h-full rounded-xl border border-line bg-surface/50 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-cyan/40">
                <div className="flex items-center justify-between">
                  <span className="text-cyan">
                    <Microscope size={17} strokeWidth={1.6} />
                  </span>
                  <span className="font-mono text-[0.62rem] tracking-[0.18em] text-dim uppercase">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold text-text">{interest.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{interest.description}</p>
                {interest.relatedProjects.length > 0 ? (
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-line-soft pt-4">
                    {interest.relatedProjects.map((slug) => (
                      <Link
                        key={slug}
                        href={`/projects/${slug}`}
                        className="font-mono text-[0.62rem] tracking-[0.14em] text-cyan uppercase hover:underline"
                      >
                        related ↗
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </PageSection>

      <PageSection
        tone="deep"
        eyebrow="Concepts"
        title="Active research concepts"
        description="Working hypotheses and system designs currently under study."
      >
        <div className="space-y-4">
          {researchConcepts.map((concept, index) => (
            <Reveal key={concept.id} delay={index * 0.07}>
              <article className="group relative overflow-hidden rounded-xl border border-line bg-surface/60 p-6 transition-all duration-500 hover:border-line-strong md:p-7">
                <div
                  aria-hidden
                  className="absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-gradient-to-b from-accent to-cyan transition-transform duration-500 group-hover:scale-y-100"
                />
                <div className="flex flex-wrap items-center gap-3">
                  <Tag tone="cyan">{concept.area}</Tag>
                  <span className="font-mono text-[0.63rem] tracking-[0.16em] text-dim uppercase">
                    {concept.status}
                  </span>
                </div>
                <h3 className="mt-4 max-w-2xl text-lg font-semibold tracking-tight text-text md:text-xl">
                  {concept.title}
                </h3>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
                  {concept.abstract}
                </p>
                {concept.slug ? (
                  <Link
                    href={`/projects/${concept.slug}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm text-cyan hover:underline"
                  >
                    Read the case study
                    <ArrowUpRight
                      size={14}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </PageSection>

      <PageSection
        eyebrow="Publications"
        title="Publications & papers"
        description={publicationsNote}
      >
        {publications.length > 0 ? (
          <ul className="space-y-4">
            {publications.map((pub) => (
              <li
                key={pub.id}
                className="rounded-xl border border-line bg-surface/60 p-6 transition-all hover:border-line-strong"
              >
                <p className="font-mono text-[0.63rem] tracking-[0.16em] text-dim uppercase">
                  {pub.venue} · {pub.year}
                </p>
                <h3 className="mt-2 text-base font-semibold text-text">{pub.title}</h3>
                {pub.url ? (
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm text-cyan hover:underline"
                  >
                    View publication ↗
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            title="No publications listed yet"
            description={publicationsNote}
            icon={<BookOpen size={18} strokeWidth={1.6} />}
          />
        )}
      </PageSection>

      <PageSection tone="deep" eyebrow="Direction" title="Long-term research direction">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-start gap-4 rounded-xl border border-line bg-surface/60 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-bg text-accent">
                  <Sparkles size={19} strokeWidth={1.6} />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-text">
                    Applied AI & automation
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    The direction anchoring this work is applied AI in real product workflows:
                    AI-assisted food-safety screening and donation matching in Achayapathra, and
                    WhatsApp and chatbot automation for business enquiries in AutoHub Solutions —
                    systems that ship, measure and improve rather than stay on paper.
                  </p>
                  <Link
                    href="/projects"
                    className="mt-4 inline-flex items-center gap-2 text-sm text-cyan hover:underline"
                  >
                    Automation project case studies
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.08}>
              <div className="h-full rounded-xl border border-line bg-surface/50 p-6">
                <h3 className="text-base font-semibold text-text">Collaboration</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Interested in working together on this research direction? Get in touch about
                  research internships, technical collaborations and innovation programmes.
                </p>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-2 rounded-md border border-accent/40 bg-accent/10 px-4 py-2.5 text-sm font-medium text-accent-hover transition-all hover:border-accent hover:bg-accent hover:text-white"
                >
                  Start a conversation
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </PageSection>
    </>
  );
}
