import { Reveal } from "./motion";
import AboutVisual from "./AboutVisual";
import EducationTimeline from "./EducationTimeline";
import { profile } from "@/data/profile";

const interests = [
  "Building modern websites",
  "Developing backend systems",
  "Exploring new technologies",
  "Working with APIs",
  "Experimenting with AI integrations",
  "Learning through personal projects",
];

export default function About() {
  return (
    <section id="about" className="border-b border-line">
      <div className="mx-auto max-w-shell px-6 py-24 sm:py-32">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                01 — About
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                A little about me.
              </h2>
            </Reveal>
          </div>

          <div className="md:col-span-8 md:col-start-6">
            <Reveal delay={0.05}>
              <p className="text-balance text-xl leading-relaxed text-ink sm:text-2xl">
                I&apos;m a {profile.role} based in {profile.location}, focused on
                turning ideas into clean, functional digital experiences.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 leading-relaxed text-muted">
                I enjoy building things for the web end to end — from crafting
                interfaces to wiring up the systems behind them. Lately I&apos;ve
                been diving into AI integrations and automation, and I learn best
                by shipping small personal projects and seeing what breaks.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                {interests.map((it) => (
                  <li key={it} className="flex items-center gap-3 text-sm text-ink">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                    {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid gap-8 border-t border-line pt-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <Reveal>
              <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                Education
              </h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                A brief record of my learning journey so far.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <EducationTimeline />
          </div>
        </div>

        {/* Depth visual — parallax stacked cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                Depth
              </p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                Layered thinking — from the interface you touch to the
                infrastructure that runs quietly behind it.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <AboutVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
