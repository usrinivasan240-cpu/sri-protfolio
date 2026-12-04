"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/cn";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Vertical progress line for timeline sections — the line draws itself
 * as the section scrolls through the viewport.
 */
export function ScrollLine({ className }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const line = lineRef.current;
    if (!wrap || !line) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      line.style.transform = "scaleY(1)";
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: { trigger: wrap, start: "top 70%", end: "bottom 75%", scrub: 0.5 },
        },
      );
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} aria-hidden className={cn("absolute top-0 bottom-0 w-px", className)}>
      <div className="h-full w-px bg-line" />
      <div
        ref={lineRef}
        className="absolute inset-x-0 top-0 h-full w-px origin-top scale-y-0 bg-gradient-to-b from-accent via-cyan to-transparent"
      />
    </div>
  );
}
