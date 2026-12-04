"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import { ParticleNetwork } from "@/components/animations/ParticleNetwork";
import { ParallaxLayer } from "@/components/animations/ParallaxLayer";
import { Avatar } from "@/components/ui/Avatar";
import { LinkButton } from "@/components/ui/Button";

const nameWords = profile.displayName.split(" ");

const quickFacts = [
  { label: "Degree", value: profile.degree },
  { label: "Institute", value: "J.J. College of Eng. & Tech." },
  { label: "CGPA", value: profile.cgpa },
  { label: "Graduating", value: profile.graduationYear },
];

export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 520], [1, 0]);
  const heroY = useTransform(scrollY, [0, 520], [0, 60]);

  const stagger = (i: number) => ({
    initial: reduce ? undefined : { opacity: 0, y: 26 },
    animate: reduce ? undefined : { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay: 0.15 + i * 0.09, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden border-b border-line pt-24 pb-16"
    >
      {/* Engineering grid + ambient lighting */}
      <div
        aria-hidden
        className="grid-bg absolute inset-0 opacity-[0.4] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_78%)]"
      />
      <div
        aria-hidden
        className="absolute top-[-18%] right-[-12%] h-[520px] w-[520px] rounded-full bg-accent/15 blur-[130px]"
      />
      <div
        aria-hidden
        className="absolute bottom-[-20%] left-[-10%] h-[460px] w-[460px] rounded-full bg-cyan/10 blur-[130px]"
      />
      <ParticleNetwork className="absolute inset-0 h-full w-full" />

      <ParallaxLayer distance={-70} className="pointer-events-none absolute inset-0">
        <div className="grid-bg h-full w-full opacity-25" />
      </ParallaxLayer>

      <motion.div style={{ opacity: heroOpacity, y: heroY }} className="container-page relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.p {...stagger(0)} className="eyebrow mb-5 flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
              </span>
              Available for opportunities · {profile.location}
            </motion.p>

            <h1 className="font-display text-[clamp(2.6rem,7vw,5rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-text">
              {nameWords.map((word, i) => (
                <span key={word + i} className="inline-block overflow-hidden pb-1 align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={reduce ? undefined : { y: "110%", opacity: 0 }}
                    animate={reduce ? undefined : { y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.95,
                      delay: 0.2 + i * 0.11,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div {...stagger(2)} className="mt-5 flex items-center gap-4">
              <span className="h-px w-10 bg-accent" />
              <p className="font-mono text-xs tracking-[0.2em] text-cyan uppercase sm:text-sm">
                {profile.title}
              </p>
            </motion.div>

            <motion.p
              {...stagger(3)}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg"
            >
              {profile.intro}
            </motion.p>

            <motion.div {...stagger(4)} className="mt-9 flex flex-wrap items-center gap-3">
              <LinkButton href="/projects" size="lg" variant="primary">
                View My Projects
                <ArrowDownRight aria-hidden size={17} />
              </LinkButton>
              <LinkButton href="/resume" size="lg" variant="outline">
                <Download aria-hidden size={16} />
                Download Resume
              </LinkButton>
              <LinkButton href="/contact" size="lg" variant="ghost">
                <Mail aria-hidden size={16} />
                Contact Me
              </LinkButton>
            </motion.div>

            <motion.div {...stagger(5)} className="mt-7 flex items-center gap-4">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-text"
              >
                <GithubIcon aria-hidden size={16} />
                GitHub
                <ArrowUpRight
                  aria-hidden
                  size={13}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              <span className="h-3 w-px bg-line-strong" />
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-text"
              >
                <LinkedinIcon aria-hidden size={16} />
                LinkedIn
                <ArrowUpRight
                  aria-hidden
                  size={13}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </motion.div>
          </div>

          {/* Profile portrait + engineering card */}
          <motion.div
            className="lg:col-span-5"
            initial={reduce ? undefined : { opacity: 0, scale: 0.94, y: 30 }}
            animate={reduce ? undefined : { opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative mx-auto max-w-sm">
              <div
                aria-hidden
                className="absolute -inset-6 rounded-full bg-[conic-gradient(from_180deg,transparent,rgba(44,107,255,0.5),transparent_45%,rgba(34,211,238,0.4),transparent)] opacity-70 blur-[2px] [animation:spin-slow_18s_linear_infinite]"
              />
              <div className="relative rounded-[26px] border border-line bg-surface/80 p-6 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.65rem] tracking-[0.2em] text-dim uppercase">
                    Profile
                  </span>
                  <span className="font-mono text-[0.65rem] tracking-[0.2em] text-cyan uppercase">
                    ID · SU
                  </span>
                </div>

                <div className="mt-6 flex justify-center">
                  <div className="relative">
                    <Avatar size={168} className="shadow-[0_20px_60px_-20px_rgba(44,107,255,0.6)]" />
                    {profile.photo.state === "pending" && (
                      <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-line bg-surface-2 px-3 py-1 font-mono text-[0.6rem] tracking-wide whitespace-nowrap text-dim uppercase">
                        Photo pending
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                  {quickFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex items-baseline justify-between gap-3 border-b border-line-soft pb-2.5 last:border-b-0"
                    >
                      <span className="font-mono text-[0.66rem] tracking-[0.16em] text-dim uppercase">
                        {fact.label}
                      </span>
                      <span className="text-right text-sm text-text">{fact.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <motion.div
                aria-hidden
                className="absolute -top-5 -left-4 rounded-lg border border-line bg-surface-2/90 px-3 py-2 font-mono text-[0.62rem] tracking-wide text-cyan backdrop-blur"
                animate={reduce ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              >
                SOFTWARE · AI · AUTOMATION · IoT
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          {...stagger(6)}
          className="mt-14 hidden items-center justify-between border-t border-line pt-6 md:flex"
        >
          <p className="font-mono text-[0.68rem] tracking-[0.2em] text-dim uppercase">
            Scroll to explore
          </p>
          <p className="font-mono text-[0.68rem] tracking-[0.2em] text-dim uppercase">
            Software · AI · Automation · IoT · Web
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
