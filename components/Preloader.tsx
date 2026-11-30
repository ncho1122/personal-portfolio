"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const KEY = "kn_preloaded";
const MIN_MS = 1100; // don't flash too fast to be seen
const MAX_MS = 2600; // never block the site longer than this

export default function Preloader() {
  const reduce = useReducedMotion();
  // Render on the server too (no content flash for first-time visitors).
  // Returning visitors are hidden by the `preloader-skip` class set in <head>.
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(8);
  const [leaving, setLeaving] = useState(false);

  const started = useRef(0);
  const targetRef = useRef(0);
  const shownRef = useRef(8);
  const rafRef = useRef(0);
  const doneRef = useRef(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {
      /* private mode */
    }
    if (seen) {
      setShow(false);
      return;
    }

    started.current = performance.now();

    // Real readiness milestones — progress reflects actual page state.
    const m = { dom: false, load: false, fonts: false };
    const compute = () => {
      let t = 8; // baseline: bar is alive immediately
      if (m.dom) t += 34;
      if (m.load) t += 38;
      if (m.fonts) t += 20;
      targetRef.current = Math.min(100, t);
    };
    compute();
    const mark = (k: keyof typeof m) => {
      m[k] = true;
      compute();
    };

    if (document.readyState === "complete") {
      mark("dom");
      mark("load");
    } else {
      const onReady = () => {
        if (document.readyState !== "loading") mark("dom");
      };
      document.addEventListener("readystatechange", onReady);
      window.addEventListener("load", () => mark("load"), { once: true });
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => mark("fonts")).catch(() => mark("fonts"));
    } else {
      mark("fonts");
    }

    const tick = () => {
      const elapsed = performance.now() - started.current;
      const cur = shownRef.current;
      const tgt = targetRef.current;
      // Time-based floor: keeps the bar moving while real resources load,
      // but it can never reach 100% on its own (capped at 90%).
      const floor = Math.min(90, 8 + (elapsed / MAX_MS) * 82);
      const eased = cur + (tgt - cur) * 0.12;
      const next = Math.max(eased, Math.min(floor, tgt >= 100 ? 100 : 90));
      shownRef.current = next;
      setProgress(Math.min(100, Math.round(next)));

      const ready = tgt >= 100 && next >= 99.2;
      const minDone = elapsed >= MIN_MS;
      const maxed = elapsed >= MAX_MS;

      if (!doneRef.current && ((ready && minDone) || maxed)) {
        doneRef.current = true;
        setProgress(100);
        try {
          sessionStorage.setItem(KEY, "1");
        } catch {
          /* ignore */
        }
        setLeaving(true);
        window.setTimeout(() => setShow(false), reduce ? 220 : 640);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafRef.current);
  }, [reduce]);

  const name = "Kristian Nicholas Abednego";

  return (
    <>
      <noscript>
        <style>{`.preloader{display:none!important}`}</style>
      </noscript>
      <AnimatePresence>
        {show && (
          <motion.div
            className="preloader fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-ink px-6 text-white"
            initial={false}
            exit={reduce ? { opacity: 0 } : { opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
            aria-hidden="true"
          >
            <div className="flex w-full max-w-xs flex-col items-center">
              <span className="pre-kn text-6xl font-semibold tracking-tighter sm:text-7xl">
                KN<span className="text-white/40">.</span>
              </span>

              <p className="pre-name mt-6 text-center text-sm font-medium tracking-wide text-white/90">
                {name}
              </p>

              <p className="pre-tag mt-2 text-center font-mono text-[10px] uppercase tracking-[0.28em] text-white/40">
                Crafting Digital Experiences
              </p>

              <div className="mt-10 w-full">
                <div className="h-px w-full overflow-hidden bg-white/15">
                  <motion.div
                    className="h-full bg-white"
                    style={{ width: `${progress}%` }}
                    transition={{ ease: "linear" }}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-white/40">
                  <span>Loading</span>
                  <span className={leaving ? "text-white" : ""}>{progress}%</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
