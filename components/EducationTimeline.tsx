import Image from "next/image";
import { Reveal } from "./motion";
import { education, type EducationEntry } from "@/data/education";

function SchoolMark({ entry, current }: { entry: EducationEntry; current: boolean }) {
  if (entry.logo) {
    return (
      <Image
        src={entry.logo}
        alt={`${entry.school || entry.stage} logo`}
        width={36}
        height={36}
        className="h-9 w-9 shrink-0 rounded-md border border-line bg-white object-contain"
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-md border font-mono text-[11px] leading-none ${
        current ? "border-ink bg-ink text-white" : "border-line bg-paper text-ink/70"
      }`}
    >
      {entry.level}
    </span>
  );
}

export default function EducationTimeline() {
  return (
    <ol aria-label="Education history" className="relative">
      {education.map((entry, index) => {
        const current = entry.status === "current";
        const isLast = index === education.length - 1;
        const title = entry.school || entry.stage;
        const period = entry.period.trim();

        return (
          <li key={entry.id} className={`relative pl-11 sm:pl-14 ${isLast ? "" : "pb-9"}`}>
            {!isLast && (
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-[15px] top-9 w-px bg-line"
              />
            )}
            <span
              aria-hidden="true"
              className={`absolute left-0 top-0 grid h-8 w-8 place-items-center rounded-full border font-mono text-[11px] leading-none ${
                current ? "border-ink bg-ink text-white" : "border-line bg-paper text-ink/70"
              }`}
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <Reveal delay={index * 0.06}>
              <article
                className={
                  current
                    ? "rounded-xl border border-ink/15 bg-white p-5"
                    : "pt-0.5"
                }
              >
                <div className="flex items-start gap-3">
                  <SchoolMark entry={entry} current={current} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4
                        className={`tracking-tight text-ink ${
                          current ? "text-lg font-semibold" : "text-base font-medium"
                        }`}
                      >
                        {title}
                      </h4>
                      {current ? (
                        <span className="rounded-full bg-ink px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white">
                          Currently Studying
                        </span>
                      ) : (
                        <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink/70">
                          Completed
                        </span>
                      )}
                    </div>

                    {current && entry.grade && (
                      <p className="mt-2">
                        <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] tracking-wide text-ink/70">
                          {entry.grade}
                        </span>
                      </p>
                    )}

                    {period && (
                      <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-ink/70">
                        {period}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
