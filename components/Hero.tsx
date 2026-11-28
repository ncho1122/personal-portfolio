"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export default function Hero() {
  const reduce = useReducedMotion();
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-line bg-grid"
    >
      <div className="mx-auto flex min-h-[100svh] max-w-shell flex-col justify-center px-6 pb-20 pt-28">
        <motion.div
          variants={container}
          initial={reduce ? false : "hidden"}
          animate="show"
          className="max-w-4xl"
        >
          {profile.availability && (
            <motion.div variants={item} className="mb-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3 py-1.5 text-xs font-medium text-muted backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {profile.availability}
              </span>
            </motion.div>
          )}

          <motion.p
            variants={item}
            className="mb-4 font-mono text-sm uppercase tracking-[0.2em] text-muted"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            variants={item}
            className="text-balance text-[15vw] font-semibold leading-[0.92] tracking-tight sm:text-7xl md:text-8xl"
          >
            {profile.displayName}
            <span className="text-muted">.</span>
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-6 flex items-center gap-3 text-lg font-medium sm:text-xl"
          >
            <span className="h-px w-8 bg-ink" />
            {profile.role}
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-balance text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
            >
              View Projects
              <ArrowDownRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-line bg-white/60 px-6 py-3 text-sm font-medium text-ink backdrop-blur transition-colors hover:border-ink"
            >
              Contact Me
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* bottom meta row */}
      <div className="mx-auto flex max-w-shell items-center justify-between px-6 pb-8 text-xs font-mono uppercase tracking-widest text-muted">
        <span>{profile.location}</span>
        <span className="hidden sm:inline">Scroll to explore ↓</span>
      </div>
    </section>
  );
}
