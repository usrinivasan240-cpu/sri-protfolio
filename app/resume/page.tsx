import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { documentsNote, resumeDocuments } from "@/data/documents";
import { PageHeader } from "@/components/ui/PageHeader";
import { PageSection } from "@/components/ui/PageSection";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { EmptyState } from "@/components/ui/EmptyState";
import { Tag } from "@/components/ui/Tag";
import { Download, FileText, ExternalLink } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Resume & CV Centre",
  description: `Download resumes and CVs of ${profile.name} — software developer, AI & automation engineer, research internship CV and detailed project portfolio.`,
  alternates: { canonical: "/resume" },
};

const available = resumeDocuments.filter((doc) => doc.file !== null);

export default function ResumePage() {
  return (
    <>
      <PageHeader
        eyebrow="Resume & CV Centre"
        title="Documents, tailored to the opportunity."
        description="Four document tracks: general software development, AI & automation, research internship, and a detailed project portfolio. Only uploaded files are offered for download."
        meta={
          <>
            <Tag tone="cyan">{resumeDocuments.length} document tracks</Tag>
            <Tag tone={available.length > 0 ? "success" : "neutral"}>
              {available.length > 0 ? `${available.length} available` : "Awaiting upload"}
            </Tag>
          </>
        }
      />

      <PageSection
        eyebrow="Documents"
        title="Select a document"
        description="Each track is versioned and dated once a file is published."
      >
        <Stagger className="grid gap-5 md:grid-cols-2" staggerDelay={0.08}>
          {resumeDocuments.map((doc) => {
            const ready = doc.file !== null;
            return (
              <StaggerItem key={doc.id} className="h-full">
                <article className="group flex h-full flex-col justify-between rounded-xl border border-line bg-surface/60 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-line-strong hover:bg-surface-2/60">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-lg border ${
                          ready
                            ? "border-accent/40 bg-accent/10 text-accent-hover"
                            : "border-line bg-bg text-dim"
                        }`}
                      >
                        <FileText size={18} strokeWidth={1.7} />
                      </span>
                      <Tag tone={ready ? "success" : "neutral"}>
                        {ready ? `v${doc.version}` : "Not published"}
                      </Tag>
                    </div>

                    <p className="mt-5 font-mono text-[0.63rem] tracking-[0.18em] text-cyan uppercase">
                      {doc.trackLabel}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-text">{doc.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{doc.description}</p>

                    <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-line-soft pt-4 font-mono text-[0.63rem] tracking-[0.14em] text-dim uppercase">
                      <div className="flex gap-2">
                        <dt>Version</dt>
                        <dd className="text-muted">{doc.version}</dd>
                      </div>
                      <div className="flex gap-2">
                        <dt>Updated</dt>
                        <dd className="text-muted">{doc.lastUpdated ?? "—"}</dd>
                      </div>
                      <div className="flex gap-2">
                        <dt>Pages</dt>
                        <dd className="text-muted">{doc.pages ?? "—"}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6">
                    {ready ? (
                      <a
                        href={doc.file ?? "#"}
                        download
                        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-accent px-4 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
                      >
                        <Download size={15} />
                        Download PDF
                      </a>
                    ) : (
                      <span className="inline-flex h-10 w-full cursor-not-allowed items-center justify-center gap-2 rounded-md border border-dashed border-line-strong px-4 text-sm text-dim">
                        <Download size={15} />
                        Awaiting document upload
                      </span>
                    )}
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>

        <Reveal delay={0.15}>
          <div className="mt-8">
            <EmptyState
              title="Documents are not available yet"
              description={documentsNote}
              icon={<Download size={18} strokeWidth={1.6} />}
            />
          </div>
        </Reveal>
      </PageSection>

      <PageSection tone="deep" eyebrow="Process" title="How documents are managed">
        <Stagger className="grid gap-4 md:grid-cols-3" staggerDelay={0.08}>
          {[
            {
              title: "One source of truth",
              text: "Document metadata — title, track, version, last-updated date — lives in a single structured data file, so downloads and listings never disagree.",
            },
            {
              title: "Versioned updates",
              text: "Each upload bumps the version and date shown on this page, so recruiters always know which revision they are reading.",
            },
            {
              title: "No fabricated credentials",
              text: "Only real, uploaded PDFs are offered. There are no sample resumes with invented experience.",
            },
          ].map((item) => (
            <StaggerItem key={item.title} className="h-full">
              <div className="h-full rounded-xl border border-line bg-surface/50 p-6">
                <h3 className="text-base font-semibold text-text">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.1}>
          <p className="mt-8 flex items-center gap-2 text-sm text-muted">
            <ExternalLink size={14} className="text-cyan" />
            Looking for a specific format?{" "}
            <a href="/contact" className="text-cyan underline underline-offset-4">
              Request a tailored version
            </a>{" "}
            — {profile.name} can prepare one for the role.
          </p>
        </Reveal>
      </PageSection>
    </>
  );
}
