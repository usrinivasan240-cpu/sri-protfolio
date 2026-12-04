import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { achievementKinds, achievements, achievementsNote } from "@/data/achievements";
import { certifications, certificationsNote } from "@/data/certifications";
import { PageHeader } from "@/components/ui/PageHeader";
import { PageSection } from "@/components/ui/PageSection";
import { EmptyState } from "@/components/ui/EmptyState";
import { Reveal } from "@/components/animations/Reveal";
import { Tag } from "@/components/ui/Tag";
import { Award, ShieldCheck, Trophy } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Achievements",
  description: `Hackathons, ideathons, technical competitions, awards, certifications and leadership contributions by ${profile.name}.`,
  alternates: { canonical: "/achievements" },
};

export default function AchievementsPage() {
  const hasAchievements = achievements.length > 0;

  return (
    <>
      <PageHeader
        eyebrow="Achievements"
        title="Recognition, competitions & certifications"
        description="Hackathon participation, ideathon results, technical competitions, awards, certifications and leadership contributions — published only when verified."
        meta={
          <>
            <Tag tone="cyan">{achievements.length} verified records</Tag>
            <Tag>{certifications.length} certifications</Tag>
          </>
        }
      />

      <PageSection
        eyebrow="Timeline"
        title="Achievements"
        description={achievementsNote}
      >
        {hasAchievements ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {achievements.map((item) => (
              <article
                key={item.id}
                className="group rounded-xl border border-line bg-surface/60 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-line-strong"
              >
                <div className="flex items-center justify-between gap-3">
                  <Tag
                    tone={
                      item.kind === "award" || item.kind === "certification"
                        ? "cyan"
                        : "accent"
                    }
                  >
                    {achievementKinds.find((k) => k.id === item.kind)?.label}
                  </Tag>
                  <span className="font-mono text-[0.65rem] text-dim">{item.date}</span>
                </div>
                <h3 className="mt-4 text-base font-semibold text-text">{item.title}</h3>
                <p className="mt-1 text-sm text-muted">{item.org}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm text-cyan hover:underline"
                  >
                    Evidence ↗
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        ) : (
          <EmptyState
            title="Achievement records pending publication"
            description={achievementsNote}
            icon={<Trophy size={18} strokeWidth={1.6} />}
            action={
              <ul className="mt-2 space-y-2 text-left text-sm text-muted">
                <li className="flex gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  Event or programme name
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  Organiser and date
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  Result, award level or certificate
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  Evidence link or certificate file
                </li>
              </ul>
            }
          />
        )}
      </PageSection>

      <PageSection
        tone="deep"
        eyebrow="Certifications"
        title="Certifications"
        description={certificationsNote}
      >
        {certifications.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <article
                key={cert.id}
                className="rounded-xl border border-line bg-surface/60 p-6 transition-all hover:border-line-strong"
              >
                <ShieldCheck size={18} className="text-cyan" />
                <h3 className="mt-4 text-base font-semibold text-text">{cert.name}</h3>
                <p className="mt-1 text-sm text-muted">{cert.issuer}</p>
                <p className="mt-3 font-mono text-[0.65rem] text-dim">{cert.issued}</p>
              </article>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No certifications published yet"
            description="Certifications will appear here once the issuer, date and credential have been verified."
            icon={<ShieldCheck size={18} strokeWidth={1.6} />}
          />
        )}
      </PageSection>

      <PageSection eyebrow="Standards" title="What gets published">
        <Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Named event and organiser",
              "Verifiable date and result",
              "Certificate file or credential link",
              "Accurate description of the contribution",
            ].map((criteria) => (
              <div
                key={criteria}
                className="rounded-xl border border-line bg-surface/50 p-5 text-sm text-muted"
              >
                <Award size={15} className="text-accent" />
                <p className="mt-3">{criteria}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 text-xs leading-relaxed text-dim">
            Nothing on this page is padded. When {profile.name} adds a record, it will be because
            it can be checked.
          </p>
        </Reveal>
      </PageSection>
    </>
  );
}
