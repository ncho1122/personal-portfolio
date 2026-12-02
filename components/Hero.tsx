"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { useSectionScroll, ParallaxLayer } from "./parallax";
import { VIEWPORT, MaskReveal } from "./motion";

export default function Hero() {
  const reduce = useReducedMotion();
  const { ref, progress } = useSectionScroll<HTMLElement>();
  const firstName = profile.displayName.split(" ")[0];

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
      ref={ref}
      id="home"
      className="relative overflow-hidden border-b border-line bg-grid"
    >
      {/* LAYER 1 — background 0.15x */}
      <ParallaxLayer
        progress={progress}
        speed={0.15}
        distance={260}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-[-20%] h-[70vh] w-[70vh] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(17,17,17,0.05),transparent_70%)]" />
        <span
          className="absolute -bottom-[6vw] left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[26vw] font-bold leading-none tracking-tighter text-transparent"
          style={{ WebkitTextStroke: "1px rgba(17,17,17,0.06)" }}
        >
          {firstName}
        </span>
      </ParallaxLayer>

      {/* LAYER 2 — far 0.4x */}
      <ParallaxLayer
        progress={progress}
        speed={0.4}
        distance={260}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute right-[8%] top-[18%] h-24 w-24 rotate-12 rounded-lg border border-ink/10" />
        <div className="absolute left-[6%] top-[62%] h-16 w-16 -rotate-6 rounded-md border border-ink/10" />
        <span className="absolute left-[18%] top-[24%] font-mono text-2xl text-ink/15">+</span>
        <span className="absolute right-[22%] bottom-[26%] font-mono text-3xl text-ink/10">+</span>
        <div className="absolute left-0 right-0 top-[38%] h-px bg-ink/[0.06]" />
      </ParallaxLayer>

      {/* LAYER 3 — near 0.7x */}
      <ParallaxLayer
        progress={progress}
        speed={0.7}
        distance={260}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute right-[14%] top-[30%] h-40 w-40 rounded-full border border-ink/10" />
        <div className="absolute right-[18%] top-[34%] h-24 w-24 rounded-full border border-ink/[0.07]" />
        <div className="absolute left-[10%] bottom-[20%] h-2 w-2 rounded-full bg-ink/20" />
        <div className="absolute left-[12%] bottom-[16%] h-1.5 w-1.5 rounded-full bg-ink/15" />
      </ParallaxLayer>

      {/* LAYER 4 — content 1.0x (natural scroll) */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-shell flex-col justify-center px-6 pb-20 pt-28">
        <motion.div
          variants={container}
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={VIEWPORT}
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

          <MaskReveal
            as="h1"
            text={profile.displayName}
            delay={0.12}
            className="text-balance text-[13vw] font-semibold leading-[0.94] tracking-tight sm:text-6xl md:text-7xl"
          />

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
      <div className="relative z-10 mx-auto flex max-w-shell items-center justify-between px-6 pb-8 text-xs font-mono uppercase tracking-widest text-muted">
        <span>{profile.location}</span>
        <span className="hidden sm:inline">Scroll to explore ↓</span>
      </div>
    </section>
  );
}
