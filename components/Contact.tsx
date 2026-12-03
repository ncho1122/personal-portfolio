"use client";

import { motion, useReducedMotion } from "framer-motion";
import { VIEWPORT, MaskReveal } from "./motion";
import { ArrowUpRight, Github, Instagram, Twitter, Mail } from "lucide-react";
import { TikTokIcon } from "./icons";
import { profile } from "@/data/profile";
import SectionBackdrop from "./SectionBackdrop";

const socialItems = [
  { label: "GitHub", href: profile.socials.github, icon: Github },
  { label: "TikTok", href: profile.socials.tiktok, icon: TikTokIcon },
  { label: "Instagram", href: profile.socials.instagram, icon: Instagram },
  { label: "X / Twitter", href: profile.socials.twitter, icon: Twitter },
];

export default function Contact() {
  const reduce = useReducedMotion();

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-ink text-white"
    >
      {/* smooth top transition from light section above */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-24 bg-gradient-to-b from-paper/10 to-transparent" />
      <SectionBackdrop variant="contact" />

      <div className="relative z-10 mx-auto max-w-shell px-6 py-28 sm:py-36">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
            07 — Contact
          </p>
          <MaskReveal
            as="h2"
            delay={0.08}
            lines={["Have an idea?", "Let's make it real."]}
            className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl"
          />
          <p className="mt-6 max-w-xl text-white/60">
            Open to freelance work, collaborations, or just a good conversation
            about code and technology.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              <Mail size={16} />
              Get in touch
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white"
            >
              <Github size={16} /> GitHub
            </a>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-4">
            {socialItems.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col gap-3 bg-ink p-6 transition-colors hover:bg-white/5"
              >
                <s.icon size={20} className="text-white/70 transition-colors group-hover:text-white" />
                <span className="flex items-center justify-between text-sm text-white/80">
                  {s.label}
                  <ArrowUpRight size={14} className="opacity-0 transition-opacity group-hover:opacity-100" />
                </span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
