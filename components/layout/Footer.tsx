import Link from "next/link";
import { MapPin, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import { primaryNav, secondaryNav } from "@/lib/navigation";
import { projects } from "@/data/projects";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line bg-bg-deep">
      <div className="container-page py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-semibold tracking-tight text-text">
              {profile.name}
            </p>
            <p className="mt-1 font-mono text-[0.72rem] tracking-[0.16em] text-cyan uppercase">
              {profile.title}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Building intelligent software, automation systems and engineering products from
              Trichy, India.
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm text-muted">
              <MapPin aria-hidden size={15} className="text-accent" />
              {profile.location}
            </div>

            <div className="mt-6 flex gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface text-muted transition-all duration-300 hover:border-accent hover:text-text"
              >
                <GithubIcon aria-hidden size={17} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface text-muted transition-all duration-300 hover:border-accent hover:text-text"
              >
                <LinkedinIcon aria-hidden size={17} />
              </a>
            </div>
          </div>

          <nav className="md:col-span-3" aria-label="Site">
            <p className="eyebrow mb-4 !text-[0.68rem] !text-dim">Sitemap</p>
            <ul className="space-y-2.5">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-text"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {secondaryNav
                .filter((s) => !s.href.startsWith("/this-page"))
                .map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted transition-colors hover:text-text"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="eyebrow mb-4 !text-[0.68rem] !text-dim">Selected Work</p>
            <ul className="space-y-2.5">
              {projects
                .filter((p) => p.featured)
                .slice(0, 4)
                .map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/projects/${p.slug}`}
                      className="group flex items-center justify-between gap-3 text-sm text-muted transition-colors hover:text-text"
                    >
                      <span className="truncate">{p.name}</span>
                      <ArrowUpRight
                        aria-hidden
                        size={14}
                        className="shrink-0 text-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono tracking-wide">
            Built with Next.js, TypeScript & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
