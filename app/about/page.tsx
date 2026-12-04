import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { researchInterests } from "@/data/research";
import { PageHeader } from "@/components/ui/PageHeader";
import { PageSection } from "@/components/ui/PageSection";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { ArrowRight, GithubIcon, GraduationCap, MapPin } from "@/lib/icons";

export const metadata: Metadata = {
  title: "About",
  description: `Biography, academic background, technical interests and professional goals of ${profile.name} — ${profile.title} based in ${profile.location}.`,
  alternates: { canonical: "/about" },
};

const facts = [
  { label: "Name", value: profile.name },
  { label: "Role", value: profile.title },
  { label: "Location", value: profile.location },
  { label: "Education", value: `${profile.degree} · ${profile.graduationYear}` },
  { label: "Institution", value: profile.institution },
  { label: "CGPA", value: profile.cgpa },
];

const journey = [
  {
    id: "foundation",
    period: "B.Tech Information Technology",
    meta: "CGPA 8.99 · Expected 2029",
    title: "Engineering foundation",
    organisation: profile.institution,
    description:
      "Undergraduate study in Information Technology, building the fundamentals in programming, data structures and software engineering practice that everything else rests on.",
  },
  {
    id: "product",
    period: "Next.js · Firebase · Vercel",
    meta: "SkipQ · Achayapathra · Clouds Nest · KSB",
    title: "Product engineering on the web",
    organisation: "Full-stack development",
    description:
      "Designing and shipping complete product flows — ordering, dashboards, maps, verification and deployment — across SkipQ, Achayapathra, Clouds Nest Ooty and KSB Construction, all running live in production.",
  },
  {
    id: "iot",
    period: "ESP32 · Sensors · Firestore",
    meta: "ESP32 Smart Parking",
    title: "IoT and smart infrastructure",
    organisation: "Connected devices",
    description:
      "Working where software meets the physical world: slot sensing, LED indication and live occupancy state synced from ESP32 firmware to Firestore and a web dashboard.",
  },
  {
    id: "automation",
    period: "Chatbots · Bots · Workflows",
    meta: "AutoHub Solutions",
    title: "Applied AI and automation",
    organisation: "Business automation",
    description:
      "Building AI chatbots, WhatsApp automation and workflow automation for real business processes on the AutoHub Solutions platform.",
  },
  {
    id: "research",
    period: "Ongoing study",
    meta: "Achayapathra · AutoHub Solutions",
    title: "Research direction",
    organisation: "AI & automation",
    description:
      "Exploring AI-assisted food-safety screening, donation matching and business enquiry automation as applied research alongside engineering work.",
  },
];

const goals = [
  "Contribute to software and AI engineering teams",
  "Pursue research internships in AI and automation",
  "Collaborate on hackathons, innovation programmes and open technical work",
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Me"
        title="A software developer who likes problems that spill off the screen."
        description={profile.summary}
        meta={
          <>
            <Tag tone="cyan">
              <MapPin size={11} /> {profile.location}
            </Tag>
            <Tag tone="accent">
              <GraduationCap size={11} /> CGPA {profile.cgpa}
            </Tag>
            <Tag>{profile.institution}</Tag>
          </>
        }
      />

      <PageSection
        eyebrow="Biography"
        title="Who I am"
        description="An honest account of my background, how I work and what I am building toward."
      >
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="space-y-5 text-[0.97rem] leading-[1.8] text-muted">
              <Reveal>
                <p>
                  I am {profile.name}, an undergraduate student of {profile.degree} at{" "}
                  {profile.institution}, working as a{" "}
                  <span className="text-text">{profile.title}</span>. I am based in{" "}
                  {profile.location}. Most of my time goes into building software that people
                  actually use, and IoT systems that reflect live sensor state.
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <p>
                  On the software side I work with Next.js, React and Firebase to take products
                  from a data model to a deployed application. SkipQ — a canteen platform covering
                  ordering, chef and server dashboards and super-admin analytics — is the clearest
                  example: a full product loop, not a demo. Alongside it, Achayapathra applies AI
                  to surplus food redistribution, AutoHub Solutions delivers chatbots and workflow
                  automation for business processes, and Clouds Nest Ooty and KSB Construction are
                  production websites shipped for real clients.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  I am equally comfortable working closer to the metal. The ESP32 smart parking
                  system pairs firmware on the microcontroller — slot sensing and LED availability
                  indicators — with a Firestore-backed data layer and a live React dashboard
                  showing deck layouts and occupancy state.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p>
                  My research interests — artificial intelligence, automation, IoT and smart
                  systems, and food technology for social impact — are not a separate track from
                  this work; they are where I want it to lead. The AI food-safety screening in
                  Achayapathra and the WhatsApp automation platform behind AutoHub Solutions are
                  the applied research directions I am developing now.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-3">
                <LinkButton href="/projects">
                  View my projects
                  <ArrowRight size={15} />
                </LinkButton>
                <LinkButton href="/research" variant="outline">
                  Research interests
                </LinkButton>
                <LinkButton href={profile.github} variant="ghost">
                  <GithubIcon size={15} />
                  GitHub
                </LinkButton>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="rounded-xl border border-line bg-surface/60 p-6">
                <div className="flex items-center gap-4 border-b border-line-soft pb-5">
                  <Avatar size={64} />
                  <div>
                    <p className="font-display text-lg font-semibold text-text">{profile.name}</p>
                    <p className="font-mono text-[0.65rem] tracking-[0.16em] text-cyan uppercase">
                      Software · AI
                    </p>
                  </div>
                </div>

                <dl className="mt-5 space-y-3.5">
                  {facts.map((fact) => (
                    <div key={fact.label} className="flex flex-col gap-1">
                      <dt className="font-mono text-[0.63rem] tracking-[0.18em] text-dim uppercase">
                        {fact.label}
                      </dt>
                      <dd className="text-sm text-text">{fact.value}</dd>
                    </div>
                  ))}
                </dl>

                {profile.photo.state === "pending" ? (
                  <p className="mt-5 border-t border-line-soft pt-4 text-xs text-dim">
                    Profile photograph is pending publication.
                  </p>
                ) : null}
              </div>
            </Reveal>
          </div>
        </div>
      </PageSection>

      <PageSection
        tone="deep"
        eyebrow="Journey"
        title="How I got here"
        description="The thread connecting my academics, product work, IoT projects and research interests."
      >
        <Stagger className="space-y-5" staggerDelay={0.08}>
          {journey.map((step) => (
            <StaggerItem key={step.id}>
              <div className="group relative overflow-hidden rounded-xl border border-line bg-surface/50 p-6 transition-all duration-500 hover:-translate-y-0.5 hover:border-line-strong">
                <div
                  aria-hidden
                  className="absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-gradient-to-b from-accent to-cyan transition-transform duration-500 group-hover:scale-y-100"
                />
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="font-mono text-[0.68rem] tracking-[0.16em] text-cyan uppercase">
                    {step.period}
                  </span>
                  <span className="font-mono text-[0.68rem] tracking-[0.14em] text-dim uppercase">
                    {step.meta}
                  </span>
                </div>
                <h3 className="mt-2.5 text-lg font-semibold text-text">{step.title}</h3>
                <p className="mt-0.5 text-sm text-muted">{step.organisation}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </PageSection>

      <PageSection
        eyebrow="Interests & Goals"
        title="What I am working toward"
        description="The areas I keep returning to, and the direction I want my career to take."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-xl border border-line bg-surface/50 p-6">
              <h3 className="text-base font-semibold text-text">Technical interests</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {researchInterests.map((interest) => (
                  <li key={interest.id}>
                    <Tag tone="cyan">{interest.title}</Tag>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-relaxed text-muted">
                I keep returning to systems where sensing, decision-making and automation meet —
                whether that is a web product reacting to live data, or a parking system reflecting
                sensor state in real time.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-xl border border-line bg-surface/50 p-6">
              <h3 className="text-base font-semibold text-text">Professional goals</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">{profile.objective}</p>
              <ul className="mt-5 space-y-2.5">
                {goals.map((goal) => (
                  <li key={goal} className="flex gap-3 text-sm text-muted">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan" />
                    {goal}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </PageSection>
    </>
  );
}
