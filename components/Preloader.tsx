"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const SESSION_KEY = "kn_preloaded";

export default function Preloader() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") {
        setVisible(false);
        return;
      }
    } catch {
      // Storage may be unavailable in private browsing; the loader still works.
    }

    let cancelled = false;
    let frame = 0;
    let paintedFrames = 0;
    let ready = false;
    let exitQueued = false;
    let domReady = document.readyState !== "loading";
    let fontsReady = !document.fonts;

    const updateReadiness = () => {
      ready = domReady && fontsReady && paintedFrames >= 2;
      if (ready) {
        try {
          sessionStorage.setItem(SESSION_KEY, "1");
        } catch {
          // Ignore storage failures; the current visit still completes normally.
        }
      }
    };

    const onDomReady = () => {
      domReady = true;
      updateReadiness();
    };
    if (!domReady) {
      document.addEventListener("DOMContentLoaded", onDomReady, { once: true });
    }

    if (document.fonts) {
      document.fonts.ready.then(
        () => {
          if (cancelled) return;
          fontsReady = true;
          updateReadiness();
        },
        () => {
          if (cancelled) return;
          // A failed optional font should not leave the page behind an overlay.
          fontsReady = true;
          updateReadiness();
        }
      );
    }

    const tick = () => {
      if (cancelled) return;
      paintedFrames += 1;
      updateReadiness();

      const target = ready
        ? 100
        : Math.min(92, (domReady ? 52 : 8) + (fontsReady ? 32 : 0) + (paintedFrames > 0 ? 8 : 0));
      const current = progressRef.current;
      const next = current + (target - current) * 0.22;
      progressRef.current = next;
      setProgress(Math.min(100, Math.round(next)));

      if (ready) {
        // Show a true 100% readiness state for one paint before starting exit.
        progressRef.current = 100;
        setProgress(100);
        if (!exitQueued) {
          exitQueued = true;
          frame = requestAnimationFrame(() => {
            if (!cancelled) setVisible(false);
          });
        }
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      document.removeEventListener("DOMContentLoaded", onDomReady);
    };
  }, []);

  const exitTransition = reduceMotion
    ? { duration: 0.15 }
    : { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <>
      <noscript>
        <style>{`.preloader{display:none!important}`}</style>
      </noscript>
      <AnimatePresence initial={false}>
        {visible && (
          <motion.div
            key="portfolio-preloader"
            className="preloader fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-ink px-6 text-white"
            initial={false}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: exitTransition }}
            aria-hidden="true"
            style={{ pointerEvents: progress >= 100 ? "none" : "auto" }}
          >
            <div className="flex w-full max-w-xs flex-col items-center">
              <span className="pre-kn text-6xl font-semibold tracking-tighter sm:text-7xl">
                KN<span className="text-white/40">.</span>
              </span>

              <p className="pre-name mt-6 text-center text-sm font-medium tracking-wide text-white/90">
                Kristian Nicholas Abednego
              </p>

              <p className="pre-tag mt-2 text-center font-mono text-[10px] uppercase tracking-[0.28em] text-white/40">
                Crafting Digital Experiences
              </p>

              <div className="mt-10 w-full">
                <div className="h-px w-full overflow-hidden bg-white/15">
                  <motion.div
                    className="h-full origin-left bg-white"
                    style={{ scaleX: progress / 100 }}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-white/40">
                  <span>Loading</span>
                  <span>{progress}%</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
