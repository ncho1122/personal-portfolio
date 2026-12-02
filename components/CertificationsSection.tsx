"use client";

import { Award } from "lucide-react";
import { useSectionScroll, ParallaxLayer } from "./parallax";
import { Reveal, RevealHeading } from "./motion";
import CertificateGallery from "./CertificateGallery";
import type { Certificate } from "@/data/certificates";

export default function CertificationsSection({ items }: { items: Certificate[] }) {
  const { ref, progress } = useSectionScroll<HTMLElement>();

  return (
    <section
      ref={ref}
      id="certifications"
      className="relative overflow-hidden border-b border-line bg-paper"
    >
      {/* Layer 1 — 0.15x */}
      <ParallaxLayer
        progress={progress}
        speed={0.15}
        distance={180}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-[-30%] h-[46vh] w-[46vh] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(17,17,17,0.05),transparent_70%)]" />
        <span
          className="absolute -bottom-[3vw] left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[18vw] font-bold leading-none tracking-tighter text-transparent"
          style={{ WebkitTextStroke: "1px rgba(17,17,17,0.05)" }}
        >
          CERTIFIED
        </span>
      </ParallaxLayer>

      {/* Layer 2 — 0.4x */}
      <ParallaxLayer
        progress={progress}
        speed={0.4}
        distance={180}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute right-[8%] top-[24%] h-20 w-20 rotate-12 rounded-lg border border-ink/10" />
        <div className="absolute left-[6%] bottom-[22%] h-14 w-14 rounded-full border border-ink/10" />
      </ParallaxLayer>

      {/* Layer 3 — 0.7x */}
      <ParallaxLayer
        progress={progress}
        speed={0.7}
        distance={180}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute left-[14%] top-[26%] h-2 w-2 rounded-full bg-ink/20" />
        <div className="absolute right-[20%] bottom-[28%] h-1.5 w-1.5 rounded-full bg-ink/15" />
      </ParallaxLayer>

      {/* Content — 1.0x */}
      <div className="relative z-10 mx-auto max-w-shell px-6 py-24 sm:py-32">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            05 — Certifications
          </p>
          <RevealHeading
            text="Certifications & credentials."
            className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl"
          />
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            A record of the courses, programs, and credentials I&apos;ve completed
            {items.length > 0
              ? ` — ${items.length} ${items.length === 1 ? "certificate" : "certificates"} so far.`
              : "."}
          </p>
        </Reveal>

        <div className="mt-12">
          {items.length > 0 ? (
            <CertificateGallery items={items} />
          ) : (
            <Reveal delay={0.05}>
              <div className="mx-auto max-w-lg rounded-2xl border border-dashed border-line bg-white p-12 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-line bg-paper">
                  <Award className="text-muted" size={26} />
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">
                  No certificates yet
                </h3>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
                  Certifications will appear here as they&apos;re added. Each one
                  includes the issuer, date, category, and a preview of the
                  original document.
                </p>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
