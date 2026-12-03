import { Reveal, MaskReveal } from "./motion";
import SectionBackdrop from "./SectionBackdrop";
import { journey } from "@/data/journey";

export default function Journey() {
  return (
    <section id="journey" className="relative overflow-hidden border-b border-line">
      <SectionBackdrop variant="journey" />
      <div className="relative z-10 mx-auto max-w-shell px-6 py-24 sm:py-32">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            06 — Journey
          </p>
          <MaskReveal
            text="How I got here."
            className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl"
          />
        </Reveal>

        <ol className="mt-14 max-w-3xl">
          {journey.map((entry, i) => (
            <Reveal key={entry.title} delay={i * 0.05}>
              <li className="relative grid grid-cols-[auto_1fr] gap-x-6 pb-10">
                <div className="flex flex-col items-center">
                  <span className="mt-1.5 h-2.5 w-2.5 rounded-full border-2 border-ink bg-paper" />
                  {i < journey.length - 1 && (
                    <span className="mt-1 w-px flex-1 bg-line" />
                  )}
                </div>
                <div className="pb-2">
                  <span className="font-mono text-xs uppercase tracking-widest text-muted">
                    {entry.period}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-ink">
                    {entry.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted">
                    {entry.description}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
