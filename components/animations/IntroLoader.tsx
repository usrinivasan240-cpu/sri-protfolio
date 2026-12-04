"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { profile } from "@/data/profile";

/**
 * First-visit intro transition. Skipped for reduced-motion users and on
 * repeat visits within the same session so navigation stays fast.
 */
export function IntroLoader() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduce) return;
    let played = false;
    try {
      played = sessionStorage.getItem("intro-played") === "1";
      sessionStorage.setItem("intro-played", "1");
    } catch {
      /* storage unavailable — play once anyway */
    }
    if (played) return;

    // Deferred so the state update happens in a timer callback, not in the
    // effect body (keeps the first commit free of cascading renders).
    const show = window.setTimeout(() => setVisible(true), 0);
    const hide = window.setTimeout(() => setVisible(false), 1450);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, [reduce]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-bg-deep"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
          aria-hidden
        >
          <div className="relative flex flex-col items-center gap-4 px-6 text-center">
            <motion.div
              className="font-display text-2xl font-semibold tracking-tight text-text sm:text-3xl"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {profile.name}
            </motion.div>
            <motion.div
              className="h-px w-40 overflow-hidden bg-line"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <motion.div
                className="h-full w-full origin-left bg-gradient-to-r from-accent to-cyan"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              />
            </motion.div>
            <motion.p
              className="font-mono text-[0.68rem] tracking-[0.28em] text-dim uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.5 }}
            >
              Initialising portfolio
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
