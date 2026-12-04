import type { Metadata } from "next";
import { contactChannels, profile } from "@/data/profile";
import { PageHeader } from "@/components/ui/PageHeader";
import { PageSection } from "@/components/ui/PageSection";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Tag } from "@/components/ui/Tag";
import { GithubIcon, LinkedinIcon, Mail, MapPin, Phone, Clock, Send } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name} — ${profile.title} based in ${profile.location}. Available for engineering roles, research internships and collaborations.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact · ${profile.name}`,
    description: "Software engineering, AI, research and collaboration enquiries.",
    url: "/contact",
    type: "website",
  },
};

const invitation = [
  {
    title: "Engineering roles",
    text: "Software development, full-stack and AI engineering positions — internships or full-time.",
  },
  {
    title: "Research internships",
    text: "Artificial intelligence, automation, IoT smart systems and intelligent engineering research.",
  },
  {
    title: "Hackathons & innovation",
    text: "Team members, mentors and organisers looking for a builder with full-stack and IoT range.",
  },
  {
    title: "Freelance & startups",
    text: "Product builds, automation projects and technical collaborations with clear scope.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's build something."
        description="Open to software engineering opportunities, AI and automation work, research internships, hackathons and technical collaborations."
        meta={
          <>
            <Tag tone="cyan">
              <Clock size={11} /> IST (UTC+5:30)
            </Tag>
            <Tag>
              <MapPin size={11} /> {profile.location}
            </Tag>
          </>
        }
      />

      <PageSection
        eyebrow="Message"
        title="Send a message"
        description="Messages are processed server-side with validation, honeypot filtering and rate limiting."
      >
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="rounded-xl border border-line bg-surface/60 p-6 md:p-7">
                <ContactForm />
              </div>
            </Reveal>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <Reveal delay={0.06}>
              <div className="rounded-xl border border-line bg-surface/50 p-6">
                <p className="eyebrow mb-4 !text-[0.68rem]">Direct channels</p>
                <ul className="space-y-4">
                  {contactChannels.map((channel) => {
                    const Icon =
                      channel.label === "Email"
                        ? Mail
                        : channel.label === "Phone"
                          ? Phone
                          : MapPin;
                    const pending = channel.state === "pending";
                    return (
                      <li key={channel.label} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-bg text-accent">
                          <Icon size={15} />
                        </span>
                        <div className="min-w-0">
                          <p className="font-mono text-[0.62rem] tracking-[0.18em] text-dim uppercase">
                            {channel.label}
                          </p>
                          {pending ? (
                            <p className="mt-1 text-sm text-muted">
                              Not published yet —{" "}
                              <span className="text-dim">use the form or social links</span>
                            </p>
                          ) : channel.href ? (
                            <a
                              href={channel.href}
                              className="mt-1 block truncate text-sm text-text hover:text-cyan"
                            >
                              {channel.value}
                            </a>
                          ) : (
                            <p className="mt-1 text-sm text-text">{channel.value}</p>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="rounded-xl border border-line bg-surface/50 p-6">
                <p className="eyebrow mb-4 !text-[0.68rem]">Profiles</p>
                <div className="flex gap-3">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-1 items-center justify-center gap-2 rounded-lg border border-line bg-bg px-4 py-3 text-sm text-muted transition-all hover:border-accent hover:text-text"
                  >
                    <GithubIcon size={16} />
                    GitHub
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-1 items-center justify-center gap-2 rounded-lg border border-line bg-bg px-4 py-3 text-sm text-muted transition-all hover:border-accent hover:text-text"
                  >
                    <LinkedinIcon size={16} />
                    LinkedIn
                  </a>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-dim">
                  Prefer asynchronous? Message me on either profile — responses are typically
                  within a day.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </PageSection>

      <PageSection
        tone="deep"
        eyebrow="Collaboration"
        title="What I am open to"
        description="A few directions where a conversation would be especially welcome."
      >
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" staggerDelay={0.07}>
          {invitation.map((item) => (
            <StaggerItem key={item.title} className="h-full">
              <div className="group h-full rounded-xl border border-line bg-surface/50 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-accent/40">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-bg text-accent transition-colors group-hover:text-cyan">
                  <Send size={15} />
                </span>
                <h3 className="mt-4 text-sm font-semibold text-text">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </PageSection>
    </>
  );
}
