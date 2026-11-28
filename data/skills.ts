// ─────────────────────────────────────────────────────────────
//  EDIT YOUR TECH STACK HERE (grouped, no fake percentages)
// ─────────────────────────────────────────────────────────────

export type SkillGroup = {
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend",
    items: ["Node.js", "REST API", "Backend Development"],
  },
  {
    title: "Tools & Infrastructure",
    items: [
      "Git",
      "GitHub",
      "Linux",
      "Docker",
      "VPS Management",
      "Cloudflare",
      "Deployment",
    ],
  },
  {
    title: "AI & Automation",
    items: ["AI Integration", "n8n", "API Integration"],
  },
];
