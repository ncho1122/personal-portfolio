// ─────────────────────────────────────────────────────────────
//  EDUCATION — newest first.
//
//  Only verified facts are filled in. School names, logos and
//  years are intentionally empty: add them here when you have
//  them and the timeline updates itself.
//
//  school  → shown as the item title once filled
//  period  → e.g. "2024 — present" or "2018 — 2021"
//  logo    → optional path under /public, e.g. "/schools/sma.png"
//            (falls back to the level initials when empty)
// ─────────────────────────────────────────────────────────────

export type EducationStatus = "current" | "completed";

export type EducationEntry = {
  id: string;
  /** Short level code, e.g. "SMA". */
  level: string;
  /** Full stage name, used as the title until a school name is added. */
  stage: string;
  /** School name — leave empty until verified. */
  school: string;
  /** Study period — leave empty until verified. */
  period: string;
  status: EducationStatus;
  /** Only for the current entry, e.g. "Grade 10". */
  grade?: string;
  /** Optional logo path under /public. */
  logo?: string;
};

export const education: EducationEntry[] = [
  {
    id: "sma",
    level: "SMA",
    stage: "Senior High School",
    school: "",
    period: "",
    status: "current",
    grade: "Grade 10 (Kelas X)",
  },
  {
    id: "smp",
    level: "SMP",
    stage: "Junior High School",
    school: "",
    period: "",
    status: "completed",
  },
  {
    id: "sd",
    level: "SD",
    stage: "Elementary School",
    school: "",
    period: "",
    status: "completed",
  },
];
