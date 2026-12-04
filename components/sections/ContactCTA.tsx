import { ArrowRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/animations/Reveal";
import { LinkButton } from "@/components/ui/Button";

export function ContactCTA() {
  return (
    <section className="section-pad relative overflow-hidden border-b border-line">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_at_bottom,rgba(44,107,255,0.14),transparent_60%)]"
      />
      <div className="container-page relative">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-line bg-surface/70 px-6 py-12 text-center md:px-14 md:py-16">
            <div
              aria-hidden
              className="grid-bg pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
            />
            <div className="relative">
              <p className="eyebrow mb-4">Contact</p>
              <h2 className="mx-auto max-w-3xl text-3xl font-semibold leading-[1.1] text-text sm:text-4xl md:text-[2.6rem]">
                Open to software, AI, research and collaboration opportunities.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted">
                Whether it is an engineering role, a research internship, a hackathon team or a
                product to build — I would like to hear about it.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <LinkButton href="/contact" size="lg" variant="primary">
                  Contact Me
                  <ArrowRight aria-hidden size={16} />
                </LinkButton>
                <LinkButton href="/resume" size="lg" variant="outline">
                  Resume & CV Centre
                </LinkButton>
                <LinkButton href={profile.github} size="lg" variant="ghost">
                  <GithubIcon aria-hidden size={16} />
                  GitHub
                </LinkButton>
                <LinkButton href={profile.linkedin} size="lg" variant="ghost">
                  <LinkedinIcon aria-hidden size={16} />
                  LinkedIn
                </LinkButton>
              </div>

              {profile.email ? (
                <p className="mt-6 font-mono text-xs tracking-[0.18em] text-cyan uppercase">
                  <Mail aria-hidden className="mr-2 inline" size={13} />
                  {profile.email}
                </p>
              ) : (
                <p className="mt-6 text-xs text-dim">
                  Direct email and phone number will appear here once published — the contact form
                  below works in the meantime.
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
