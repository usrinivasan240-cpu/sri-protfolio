"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/cn";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ParallaxLayerProps {
  children: ReactNode;
  className?: string;
  /** Pixels of travel across the scroll range (negative moves up). */
  distance?: number;
  start?: string;
  end?: string;
}

export function ParallaxLayer({
  children,
  className,
  distance = -80,
  start = "top bottom",
  end = "bottom top",
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: distance,
        ease: "none",
        scrollTrigger: { trigger: el, start, end, scrub: 0.6 },
      });
    }, ref);

    return () => ctx.revert();
  }, [distance, start, end]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
