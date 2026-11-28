// ─────────────────────────────────────────────────────────────
//  EDIT YOUR JOURNEY HERE.
//  Placeholders only — replace with your real milestones.
//  Do NOT invent employment history.
// ─────────────────────────────────────────────────────────────

export type JourneyEntry = {
  period: string;
  title: string;
  description: string;
};

export const journey: JourneyEntry[] = [
  {
    period: "Start",
    title: "Writing my first lines of code",
    description:
      "Began exploring how websites work — HTML, CSS, and the curiosity to build things for the web.",
  },
  {
    period: "Growing",
    title: "Going full-stack",
    description:
      "Moved into JavaScript, React and Node.js, learning to build both interfaces and the backend behind them.",
  },
  {
    period: "Now",
    title: "Building & experimenting",
    description:
      "Shipping personal projects, self-hosting on VPS, and exploring AI integrations and automation.",
  },
  {
    period: "Next",
    title: "Always learning",
    description:
      "Learning and shipping something new every week. (Add your next milestone here.)",
  },
];
