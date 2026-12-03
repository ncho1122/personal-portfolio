import { Reveal, MaskReveal, RevealGroup, RevealItem } from "./motion";
import SectionBackdrop from "./SectionBackdrop";
import AboutVisual from "./AboutVisual";
import EducationTimeline from "./EducationTimeline";
import { profile } from "@/data/profile";

const interests = [
  "Building modern web apps",
  "Exploring new technologies",
  "Integrating AI capabilities",
  "Developing backend systems",
  "Working with APIs",
  "Shipping personal projects",
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden border-b border-line">
      <SectionBackdrop variant="about" />
      <div className="relative z-10 mx-auto max-w-shell px-6 py-24 sm:py-32">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                01 — About
              </p>
              <MaskReveal
                text="A little about me."
                className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl"
              />
            </Reveal>
          </div>

          <div className="md:col-span-8 md:col-start-6">
            <MaskReveal
              as="h2"
              delay={0.05}
              text="I'm a Full-Stack Developer based in Surakarta, Indonesia, building modern web applications and AI-powered solutions."
              className="max-w-3xl text-balance text-2xl font-semibold leading-[1.2] tracking-tight text-ink sm:text-3xl lg:text-4xl"
            />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-[17px] sm:leading-8">
                I enjoy building web products end to end—from responsive interfaces to reliable backend systems and APIs. Alongside web development, I actively experiment with AI integrations and automation. Most of my growth comes from exploring new technologies and sharpening my skills through hands-on personal projects.
              </p>
            </Reveal>

            <RevealGroup
              as="ul"
              aria-label="What I do"
              stagger={0.06}
              className="mt-10 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2"
            >
              {interests.map((it) => (
                <RevealItem as="li" key={it} y={12} className="flex items-center gap-3 text-sm text-ink">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                  {it}
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>

        <div className="mt-16 grid gap-8 border-t border-line pt-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <Reveal>
              <MaskReveal
                as="h3"
                text="Education"
                className="text-xl font-semibold tracking-tight text-ink sm:text-2xl"
              />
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
