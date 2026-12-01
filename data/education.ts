// ─────────────────────────────────────────────────────────────
//  EDUCATION — chronological, oldest first (01 → 03).
//
//  school   → official school name
//  stage    → education level shown under the name
//  period   → study period exactly as provided
//  status   → "current" (still studying) or "completed"
//  grade    → optional, only for the current entry
//  mapsUrl  → Google Maps link for the school location
//  logo     → optional path under /public, e.g. "/schools/sma.png"
//             (falls back to the level initials when empty)
// ─────────────────────────────────────────────────────────────

export type EducationStatus = "current" | "completed";

export type EducationEntry = {
  id: string;
  /** Short level code, e.g. "SMA". */
  level: string;
  /** Education level, e.g. "Senior High School". */
  stage: string;
  /** Official school name. */
  school: string;
  /** Study period, e.g. "2023–2026". */
  period: string;
  status: EducationStatus;
  /** Only for the current entry, e.g. "Grade 10 (Kelas X)". */
  grade?: string;
  /** Google Maps link for the school location. */
  mapsUrl: string;
  /** Optional logo path under /public. */
  logo?: string;
};

export const education: EducationEntry[] = [
  {
    id: "sd",
    level: "SD",
    stage: "Elementary School",
    school: "SD Kristen Pinilih Estu Karangdowo",
    period: "2016–2023",
    status: "completed",
    mapsUrl: "https://maps.app.goo.gl/sEXCaUG9DnqRAh6n9",
    logo: "/schools/sd.png",
  },
  {
    id: "smp",
    level: "SMP",
    stage: "Junior High School",
    school: "SMP Widya Wacana Kartasura",
    period: "2023–2026",
    status: "completed",
    mapsUrl: "https://maps.app.goo.gl/dBe58zQaMqeB2Yc29",
    logo: "/schools/smp.png",
  },
  {
    id: "sma",
    level: "SMA",
    stage: "Senior High School",
    school: "SMA Widya Wacana Surakarta",
    period: "2026–Present",
    status: "current",
    grade: "Grade 10 (Kelas X)",
    mapsUrl: "https://maps.app.goo.gl/BS9ueWifxdwsug3y6",
    logo: "/schools/sma.png",
  },
];
