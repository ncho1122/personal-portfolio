"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { Reveal } from "./motion";
import { education, type EducationEntry } from "@/data/education";

function SchoolMark({ entry, current }: { entry: EducationEntry; current: boolean }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (entry.logo && !imageFailed) {
    return (
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md border border-line bg-white p-1.5">
        <Image
          src={entry.logo}
          alt={`${entry.school} logo`}
          width={48}
          height={48}
          className="h-full w-full object-contain"
          onError={() => setImageFailed(true)}
        />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`grid h-12 w-12 shrink-0 place-items-center rounded-md border font-mono text-xs leading-none ${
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

        return (
          <li key={entry.id} className={`relative pl-11 sm:pl-14 ${isLast ? "" : "pb-4"}`}>
            {!isLast && (
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-[15px] top-9 w-px bg-line"
              />
            )}
            <span
              aria-hidden="true"
              className={`absolute left-0 top-4 grid h-8 w-8 place-items-center rounded-full border font-mono text-[11px] leading-none ${
                current ? "border-ink bg-ink text-white" : "border-line bg-paper text-ink/70"
              }`}
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <Reveal delay={index * 0.06}>
              <a
                href={entry.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-start gap-3 rounded-xl border p-4 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:p-5 ${
                  current
                    ? "border-ink/25 bg-white hover:border-ink/50"
                    : "border-line bg-white hover:border-ink/30"
                }`}
              >
                <SchoolMark entry={entry} current={current} />

                <div className="min-w-0 flex-1">
                  <h4
                    className={`tracking-tight text-ink ${
                      current ? "text-lg font-semibold" : "text-base font-medium"
                    }`}
                  >
                    {entry.school}
                  </h4>

                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">
                    {entry.stage} · {entry.period}
                  </p>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    {current ? (
                      <span className="rounded-full bg-ink px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white">
                        Currently Studying
                      </span>
                    ) : (
                      <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink/70">
                        Completed
                      </span>
                    )}

                    {current && entry.grade && (
                      <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] tracking-wide text-ink/70">
                        {entry.grade}
                      </span>
                    )}
                  </div>
                </div>

                <MapPin
                  aria-hidden="true"
                  size={16}
                  className="mt-1 shrink-0 text-muted transition-colors group-hover:text-ink"
                />
              </a>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
