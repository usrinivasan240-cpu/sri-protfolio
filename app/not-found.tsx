import Link from "next/link";
import { ArrowLeft, Search } from "@/lib/icons";
import { primaryNav } from "@/lib/navigation";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[70vh] items-center overflow-hidden border-b border-line pt-32 pb-20">
      <div
        aria-hidden
        className="grid-bg absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
      />
      <div
        aria-hidden
        className="absolute top-1/3 left-1/2 h-[380px] w-[640px] -translate-x-1/2 rounded-full bg-accent/12 blur-[120px]"
      />

      <div className="container-page relative text-center">
        <p className="font-mono text-[0.75rem] tracking-[0.3em] text-cyan uppercase">Error 404</p>
        <h1 className="mt-5 font-display text-[clamp(2.5rem,8vw,5.5rem)] leading-[0.95] font-semibold tracking-tight text-text">
          Page not found
        </h1>
        <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-muted">
          The page you requested does not exist — it may have been renamed, or the link is
          outdated.
        </p>

        <div className="mx-auto mt-10 flex max-w-xl flex-wrap items-center justify-center gap-2.5">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full border border-line bg-surface/60 px-4 py-2 font-mono text-[0.68rem] tracking-[0.14em] text-muted uppercase transition-all hover:border-accent hover:text-text"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-md bg-accent px-5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            <ArrowLeft size={15} />
            Back to home
          </Link>
          <Link
            href="/projects"
            className="inline-flex h-11 items-center gap-2 rounded-md border border-line-strong px-5 text-sm text-text transition-all hover:border-accent hover:bg-accent/10"
          >
            <Search size={15} />
            Browse projects
          </Link>
        </div>
      </div>
    </div>
  );
}
