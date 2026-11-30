"use client";

import { useSectionScroll, ParallaxLayer } from "./parallax";
import { Reveal } from "./motion";

export default function CertificatesHero({ count }: { count: number }) {
  const { ref, progress } = useSectionScroll<HTMLElement>();

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-b border-line bg-grid"
    >
      {/* Layer 1 — 0.15x */}
      <ParallaxLayer
        progress={progress}
        speed={0.15}
        distance={200}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-[-30%] h-[50vh] w-[50vh] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(17,17,17,0.05),transparent_70%)]" />
        <span
          className="absolute -bottom-[4vw] left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[20vw] font-bold leading-none tracking-tighter text-transparent"
          style={{ WebkitTextStroke: "1px rgba(17,17,17,0.06)" }}
        >
          CERTIFIED
        </span>
      </ParallaxLayer>

      {/* Layer 2 — 0.4x */}
      <ParallaxLayer
        progress={progress}
        speed={0.4}
        distance={200}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute right-[10%] top-[32%] h-20 w-20 rotate-12 rounded-lg border border-ink/10" />
        <div className="absolute left-[8%] bottom-[24%] h-14 w-14 rounded-full border border-ink/10" />
        <div className="absolute left-0 right-0 top-[46%] h-px bg-ink/[0.06]" />
      </ParallaxLayer>

      {/* Layer 3 — 0.7x */}
      <ParallaxLayer
        progress={progress}
        speed={0.7}
        distance={200}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute left-[16%] top-[28%] h-2 w-2 rounded-full bg-ink/20" />
        <div className="absolute right-[22%] bottom-[30%] h-1.5 w-1.5 rounded-full bg-ink/15" />
      </ParallaxLayer>

      {/* Content — 1.0x */}
      <div className="relative z-10 mx-auto max-w-shell px-6 pb-16 pt-32 sm:pb-24 sm:pt-40">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            Certifications
          </p>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            Certifications &amp; credentials.
          </h1>
          <p className="mt-6 max-w-xl leading-relaxed text-muted">
            A record of the courses, programs, and credentials I&apos;ve completed
            — {count} {count === 1 ? "certificate" : "certificates"} so far.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
