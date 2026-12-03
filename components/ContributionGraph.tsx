"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { createPortal } from "react-dom";
import { ExternalLink } from "lucide-react";
import type { ContributionDay } from "@/lib/types";

const DAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];
const MONTH_LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const LEVEL_CLASSES = [
  "bg-ink/[0.06]",
  "bg-ink/20",
  "bg-ink/40",
  "bg-ink/65",
  "bg-ink/90",
];

type Week = {
  days: (ContributionDay | null)[];
  month: string | null;
};

function buildWeeks(days: ContributionDay[]): Week[] {
  if (days.length === 0) return [];

  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const start = Date.parse(`${sorted[0].date}T00:00:00Z`);
  const end = Date.parse(`${sorted[sorted.length - 1].date}T00:00:00Z`);
  const weekCount = Math.floor((end - start) / 604800000) + 1;

  const weeks: Week[] = Array.from({ length: weekCount }, () => ({
    days: Array<ContributionDay | null>(7).fill(null),
    month: null,
  }));

  for (const day of sorted) {
    const time = Date.parse(`${day.date}T00:00:00Z`);
    const weekIndex = Math.floor((time - start) / 604800000);
    const dayIndex = new Date(time).getUTCDay();
    weeks[weekIndex].days[dayIndex] = day;
  }

  let previousMonth = -1;
  for (let i = 0; i < weeks.length; i += 1) {
    const thursday = new Date(start + (i * 7 + 3) * 86400000);
    const month = thursday.getUTCMonth();
    if (month !== previousMonth) {
      weeks[i].month = MONTH_LABELS[month];
      previousMonth = month;
    }
  }

  return weeks;
}

function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function countLabel(count: number) {
  return `${count} contribution${count === 1 ? "" : "s"}`;
}

type ActiveCell = {
  date: string;
  count: number;
  x: number;
  y: number;
};

export default function ContributionGraph({
  days,
  total,
  username,
}: {
  days: ContributionDay[];
  total: number;
  username: string;
}) {
  const weeks = buildWeeks(days);
  const [active, setActive] = useState<ActiveCell | null>(null);
  const graphRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el && el.scrollWidth > el.clientWidth) {
      el.scrollLeft = el.scrollWidth;
    }
  }, []);

  useEffect(() => {
    if (!active) return;

    const clear = () => setActive(null);
    const onPointerDown = (e: PointerEvent) => {
      if (!graphRef.current?.contains(e.target as Node)) clear();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") clear();
    };

    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("scroll", clear, { passive: true });
    window.addEventListener("resize", clear);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", clear);
      window.removeEventListener("resize", clear);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  const show = (e: ReactPointerEvent<HTMLButtonElement>, day: ContributionDay) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setActive({
      date: day.date,
      count: day.count,
      x: Math.min(Math.max(rect.left + rect.width / 2, 96), window.innerWidth - 96),
      y: rect.top,
    });
  };

  return (
    <div className="rounded-xl border border-line bg-white p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-ink">
          {total === 0 ? (
            "No contributions in the last year."
          ) : (
            <>
              <span className="font-semibold">{total}</span> contribution
              {total === 1 ? "" : "s"} in the last year
            </>
          )}
        </p>
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[32px] items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-ink"
        >
          @{username}
          <ExternalLink size={12} />
        </a>
      </div>

      <div ref={graphRef} className="mt-5 flex gap-2">
        <div
          aria-hidden="true"
          className="flex shrink-0 flex-col gap-[3px] pt-[14px]"
        >
          {DAY_LABELS.map((label, i) => (
            <span
              key={i}
              className="flex h-[10px] w-6 items-center justify-end pr-0.5 text-[10px] leading-none text-muted"
            >
              {label}
            </span>
          ))}
        </div>

        <div
          ref={scrollRef}
          onScroll={() => setActive(null)}
          className="min-w-0 flex-1 overflow-x-auto pb-1"
        >
          <div className="mx-auto w-max">
            <div aria-hidden="true" className="mb-1 flex gap-[3px]">
              {weeks.map((week, i) => (
                <span key={i} className="relative h-[10px] w-[10px] shrink-0">
                  {week.month && (
                    <span className="absolute left-0 top-0 whitespace-nowrap text-[10px] leading-none text-muted">
                      {week.month}
                    </span>
                  )}
                </span>
              ))}
            </div>

            <div className="flex gap-[3px]">
              {weeks.map((week, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-[3px]">
                  {week.days.map((day, dayIndex) =>
                    day ? (
                      <button
                        key={day.date}
                        type="button"
                        tabIndex={-1}
                        aria-label={`${countLabel(day.count)} on ${formatDate(day.date)}`}
                        onPointerEnter={(e) => {
                          if (e.pointerType !== "touch") show(e, day);
                        }}
                        onPointerLeave={(e) => {
                          if (e.pointerType !== "touch") setActive(null);
                        }}
                        onPointerDown={(e) => show(e, day)}
                        className={`h-[10px] w-[10px] rounded-[2px] ${
                          LEVEL_CLASSES[day.level] ?? LEVEL_CLASSES[0]
                        } hover:ring-1 hover:ring-ink/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/40`}
                      />
                    ) : (
                      <span
                        key={`${weekIndex}-${dayIndex}`}
                        aria-hidden="true"
                        className="h-[10px] w-[10px]"
                      />
                    )
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end gap-1.5 text-[10px] text-muted">
        <span>Less</span>
        {LEVEL_CLASSES.map((className) => (
          <span
            key={className}
            className={`h-[10px] w-[10px] rounded-[2px] ${className}`}
          />
        ))}
        <span>More</span>
      </div>

      {active &&
        createPortal(
          <div
            role="tooltip"
            className="pointer-events-none fixed z-[60] -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md bg-ink px-2 py-1 text-[11px] font-medium text-white shadow-lg"
            style={{ left: active.x, top: active.y - 6 }}
          >
            {active.count === 0 ? "No contributions" : countLabel(active.count)}
            <span className="text-white/60"> · </span>
            {formatDate(active.date)}
          </div>,
          document.body
        )}
    </div>
  );
}
