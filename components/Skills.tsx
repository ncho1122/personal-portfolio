"use client";

import { motion, useReducedMotion } from "framer-motion";
import { VIEWPORT } from "./motion";
import { Reveal, MaskReveal } from "./motion";
import SectionBackdrop from "./SectionBackdrop";
import { skillGroups } from "@/data/skills";

export default function Skills() {
  const reduce = useReducedMotion();
  return (
    <section id="skills" className="relative overflow-hidden border-b border-line bg-paper">
      <SectionBackdrop variant="skills" />
      <div className="relative z-10 mx-auto max-w-shell px-6 py-24 sm:py-32">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            02 — Skills
          </p>
          <MaskReveal
            text="The tools I build with."
            className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl"
          />
        </Reveal>

        <motion.div
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={VIEWPORT}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } },
          }}
          className="mt-14 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2"
        >
          {skillGroups.map((group) => (
            <motion.div
              key={group.title}
              variants={{
                hidden: reduce ? {} : { opacity: 0, y: 26 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="bg-white"
            >
              <div className="h-full p-7">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-ink">
                    {group.title}
                  </h3>
                  <span className="font-mono text-xs text-muted">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line bg-paper px-3 py-1.5 text-sm text-ink transition-colors hover:border-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
