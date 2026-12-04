import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/data/profile";
import { education } from "@/data/education";
import { achievements } from "@/data/achievements";
import { PageHeader } from "@/components/ui/PageHeader";
import { PageSection } from "@/components/ui/PageSection";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Tag } from "@/components/ui/Tag";
import { EmptyState } from "@/components/ui/EmptyState";
import { ArrowRight, GraduationCap, BookOpen, Trophy } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Education",
  description: `Academic background of ${profile.name} — ${profile.degree} at ${profile.institution}, CGPA ${profile.cgpa}, expected graduation ${profile.graduationYear}.`,
  alternates: { canonical: "/education" },
};

const highlights = [
  {
    icon: GraduationCap,
    label: "Degree",
    value: profile.degree,
    detail: "Undergraduate programme in Information Technology",
  },
  {
    icon: BookOpen,
    label: "Institution",
    value: profile.institution,
    detail: profile.location,
  },
  {
    icon: Trophy,
    label: "Performance",
    value: `CGPA ${profile.cgpa}`,
    detail: `Expected graduation ${profile.graduationYear}`,
  },
];

export default function EducationPage() {
  const entry = education[0];

  return (
    <>
      <PageHeader
        eyebrow="Education"
        title="Academic background"
        description={`${profile.degree} at ${profile.institution} — with a current CGPA of ${profile.cgpa}, expected to graduate in ${profile.graduationYear}.`}
        meta={
          <>
            <Tag tone="cyan">CGPA {profile.cgpa}</Tag>
            <Tag tone="accent">Graduating {profile.graduationYear}</Tag>
            <Tag>{profile.location}</Tag>
          </>
        }
      />

      <PageSection eyebrow="Programme" title="Degree & institution">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <article className="rounded-xl border border-line bg-surface/60 p-6 md:p-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-bg text-accent">
                    <GraduationCap size={18} />
                  </span>
                  <Tag tone="accent">{entry.status}</Tag>
                </div>
                <h2 className="mt-5 text-2xl font-semibold tracking-tight text-text">
                  {entry.degree}
                </h2>
                <p className="mt-1 text-base text-muted">{entry.institution}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">{entry.summary}</p>

                <dl className="mt-6 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
                  {[
                    { label: "Period", value: entry.period },
                    { label: "CGPA", value: entry.cgpa },
                    { label: "Location", value: entry.location },
                  ].map((cell) => (
                    <div key={cell.label} className="bg-bg px-4 py-3.5">
                      <dt className="font-mono text-[0.62rem] tracking-[0.18em] text-dim uppercase">
                        {cell.label}
                      </dt>
                      <dd className="mt-1.5 text-sm text-text">{cell.value}</dd>
                    </div>
                  ))}
                </dl>

                <ul className="mt-6 space-y-2.5">
                  {entry.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-sm text-muted">
                      <span
                        aria-hidden
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>

          <div className="grid gap-4 lg:col-span-5">
            {highlights.map((item, i) => (
              <Reveal key={item.label} delay={i * 0.07}>
                <div className="rounded-xl border border-line bg-surface/50 p-5 transition-all duration-500 hover:-translate-y-0.5 hover:border-line-strong">
                  <div className="flex items-center gap-3">
                    <item.icon size={16} className="text-cyan" />
                    <span className="font-mono text-[0.63rem] tracking-[0.18em] text-dim uppercase">
                      {item.label}
                    </span>
                  </div>
                  <p className="mt-3 text-base font-medium text-text">{item.value}</p>
                  <p className="mt-1 text-sm text-muted">{item.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </PageSection>

      <PageSection
        tone="deep"
        eyebrow="Coursework"
        title="Relevant coursework"
        description="Course lists are published only once they are confirmed against the current semester plan."
      >
        <EmptyState
          title="Coursework list pending"
          description="Subjects and electives will be listed here as soon as they are confirmed. Nothing is published speculatively."
          icon={<BookOpen size={18} strokeWidth={1.6} />}
        />
      </PageSection>

      <PageSection
        eyebrow="Academic achievements"
        title="Recognition & activities"
        description="Hackathons, ideathons, competitions, awards and certifications appear in the achievements section."
      >
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" staggerDelay={0.07}>
          {[
            "Hackathon participation",
            "Ideathon achievements",
            "Technical competitions",
            "Certifications & leadership",
          ].map((label) => (
            <StaggerItem key={label} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-xl border border-line bg-surface/50 p-5">
                <p className="text-sm font-medium text-text">{label}</p>
                <p className="mt-4 font-mono text-[0.63rem] tracking-[0.16em] text-dim uppercase">
                  {achievements.length > 0 ? "Published" : "Pending verification"}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.15}>
          <Link
            href="/achievements"
            className="group mt-8 inline-flex items-center gap-2 text-sm text-cyan hover:underline"
          >
            Open the achievements section
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </PageSection>
    </>
  );
}
