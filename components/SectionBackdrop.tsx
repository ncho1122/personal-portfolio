import type { CSSProperties } from "react";

export type SectionBackdropVariant =
  | "home"
  | "about"
  | "skills"
  | "github"
  | "projects"
  | "certifications"
  | "journey"
  | "contact"
  | "get-in-touch"
  | "guestbook";

type ShapeKind = "orb" | "ring" | "square" | "dot" | "plus" | "line";

type Float = {
  x: number;
  y: number;
  rotate?: number;
  duration: number;
  delay: number;
};

type Shape = {
  kind: ShapeKind;
  className: string;
  rotate?: number;
  float?: Float;
};

const SHAPES: Record<SectionBackdropVariant, Shape[]> = {
  home: [
    {
      kind: "orb",
      className:
        "left-1/2 top-[-18%] h-[68vh] w-[68vh] -translate-x-1/2 bg-[radial-gradient(circle,rgba(17,17,17,0.085),transparent_70%)]",
    },
    {
      kind: "ring",
      className:
        "right-[8%] top-[18%] h-32 w-32 border-ink/[0.15] sm:h-40 sm:w-40",
      float: { x: -16, y: 20, rotate: 2, duration: 28, delay: -9 },
    },
    {
      kind: "square",
      className:
        "left-[6%] top-[60%] h-14 w-14 border-ink/[0.15] sm:h-16 sm:w-16",
      rotate: -6,
      float: { x: 16, y: -18, rotate: 4, duration: 24, delay: -15 },
    },
    {
      kind: "plus",
      className: "left-[18%] top-[26%] hidden text-2xl text-ink/[0.26] sm:block",
    },
    {
      kind: "plus",
      className: "right-[22%] bottom-[26%] hidden text-3xl text-ink/[0.26] sm:block",
    },
    {
      kind: "line",
      className:
        "left-[6%] right-[6%] top-[13%] h-px bg-gradient-to-r from-transparent via-ink/[0.10] to-transparent",
    },
    {
      kind: "dot",
      className: "left-[10%] bottom-[20%] h-2 w-2 bg-ink/[0.30]",
    },
    {
      kind: "dot",
      className: "left-[12%] bottom-[16%] h-1.5 w-1.5 bg-ink/[0.24]",
    },
  ],
  about: [
    {
      kind: "orb",
      className:
        "-left-24 bottom-[10%] h-72 w-72 bg-[radial-gradient(circle,rgba(17,17,17,0.08),transparent_70%)] sm:h-96 sm:w-96",
    },
    {
      kind: "orb",
      className:
        "-right-28 top-[8%] h-64 w-64 bg-[radial-gradient(circle,rgba(17,17,17,0.075),transparent_70%)] sm:h-[22rem] sm:w-[22rem]",
    },
    {
      kind: "ring",
      className:
        "-right-20 top-[42%] h-56 w-56 border-ink/[0.15] sm:h-80 sm:w-80",
      float: { x: -18, y: 16, duration: 30, delay: -12 },
    },
    {
      kind: "ring",
      className:
        "-left-12 top-[28%] h-24 w-24 border-ink/[0.15] sm:h-36 sm:w-36",
      float: { x: 14, y: -12, duration: 26, delay: -7 },
    },
    {
      kind: "ring",
      className:
        "right-[14%] top-[3%] h-16 w-16 border-ink/[0.16] sm:h-20 sm:w-20",
    },
    {
      kind: "square",
      className:
        "left-[4%] top-[18%] hidden h-12 w-12 border-ink/[0.13] sm:block sm:h-14 sm:w-14",
      rotate: 12,
      float: { x: 10, y: -14, rotate: -3, duration: 26, delay: -6 },
    },
    {
      kind: "square",
      className:
        "-left-5 top-[46%] h-12 w-12 border-ink/[0.14] sm:h-14 sm:w-14",
      rotate: 8,
      float: { x: 8, y: -10, duration: 28, delay: -11 },
    },
    {
      kind: "plus",
      className: "right-[6%] top-[16%] text-xl text-ink/[0.26] sm:text-2xl",
    },
    {
      kind: "plus",
      className: "left-[7%] top-[34%] hidden text-2xl text-ink/[0.26] sm:block",
    },
    {
      kind: "plus",
      className: "right-[8%] bottom-[22%] text-xl text-ink/[0.26] sm:text-2xl",
    },
    {
      kind: "line",
      className:
        "left-[4%] top-[38%] h-px w-20 bg-gradient-to-r from-ink/[0.10] to-transparent sm:w-28",
    },
    {
      kind: "line",
      className:
        "right-[3%] top-[20%] h-40 w-px bg-gradient-to-b from-ink/[0.10] to-transparent",
    },
    {
      kind: "dot",
      className: "right-[12%] bottom-[18%] h-1.5 w-1.5 bg-ink/[0.24]",
    },
    {
      kind: "dot",
      className: "left-[6%] bottom-[32%] h-2 w-2 bg-ink/[0.28]",
    },
  ],
  skills: [
    {
      kind: "orb",
      className:
        "-right-24 bottom-[8%] h-72 w-72 bg-[radial-gradient(circle,rgba(17,17,17,0.075),transparent_70%)] sm:h-80 sm:w-80",
    },
    {
      kind: "ring",
      className:
        "-left-16 top-[10%] h-44 w-44 border-ink/[0.15] sm:-left-12 sm:h-56 sm:w-56",
      float: { x: 14, y: 18, duration: 32, delay: -14 },
    },
    {
      kind: "ring",
      className:
        "right-[16%] top-[8%] h-20 w-20 border-ink/[0.15] sm:h-24 sm:w-24",
    },
    {
      kind: "square",
      className:
        "right-[5%] top-[12%] hidden h-12 w-12 border-ink/[0.13] sm:block",
      rotate: -8,
      float: { x: 12, y: 16, rotate: 4, duration: 27, delay: -5 },
    },
    {
      kind: "plus",
      className: "right-[7%] top-[6%] text-lg text-ink/[0.26] sm:text-xl",
    },
    {
      kind: "plus",
      className: "left-[7%] top-[24%] hidden text-2xl text-ink/[0.26] sm:block",
    },
    {
      kind: "plus",
      className: "right-[18%] bottom-[12%] hidden text-2xl text-ink/[0.26] sm:block",
    },
    {
      kind: "line",
      className:
        "left-[6%] top-[10%] h-px w-24 bg-gradient-to-r from-ink/[0.10] to-transparent",
    },
    {
      kind: "dot",
      className: "left-[6%] bottom-[16%] h-1.5 w-1.5 bg-ink/[0.24]",
    },
    {
      kind: "dot",
      className: "right-[14%] bottom-[10%] h-2 w-2 bg-ink/[0.28]",
    },
  ],
  github: [
    {
      kind: "orb",
      className:
        "right-[-12%] top-[-16%] h-80 w-80 bg-[radial-gradient(circle,rgba(17,17,17,0.075),transparent_70%)]",
    },
    {
      kind: "ring",
      className:
        "-left-24 bottom-[-18%] h-80 w-80 border-ink/[0.13] sm:h-[26rem] sm:w-[26rem]",
      float: { x: 16, y: -14, duration: 34, delay: -16 },
    },
    {
      kind: "square",
      className:
        "right-[5%] bottom-[14%] h-12 w-12 border-ink/[0.14] sm:h-14 sm:w-14",
      rotate: -7,
      float: { x: 10, y: -12, duration: 26, delay: -9 },
    },
    {
      kind: "plus",
      className: "right-[7%] top-[18%] text-xl text-ink/[0.26] sm:text-2xl",
    },
    {
      kind: "plus",
      className: "left-[10%] bottom-[20%] hidden text-2xl text-ink/[0.26] sm:block",
    },
    {
      kind: "line",
      className:
        "right-[6%] top-[10%] h-px w-24 bg-gradient-to-l from-ink/[0.10] to-transparent",
    },
    {
      kind: "dot",
      className: "left-[5%] top-[18%] h-1.5 w-1.5 bg-ink/[0.24]",
    },
    {
      kind: "dot",
      className: "right-[14%] bottom-[10%] h-2 w-2 bg-ink/[0.28]",
    },
  ],
  projects: [
    {
      kind: "orb",
      className:
        "left-[-10%] bottom-[4%] h-72 w-72 bg-[radial-gradient(circle,rgba(17,17,17,0.075),transparent_70%)] sm:h-80 sm:w-80",
    },
    {
      kind: "ring",
      className:
        "-right-20 top-[16%] h-56 w-56 border-ink/[0.15] sm:-right-16 sm:h-72 sm:w-72",
      float: { x: -16, y: 18, duration: 30, delay: -10 },
    },
    {
      kind: "square",
      className:
        "left-[4%] top-[12%] hidden h-12 w-12 border-ink/[0.13] sm:block",
      rotate: 8,
      float: { x: 12, y: 14, rotate: -4, duration: 25, delay: -7 },
    },
    {
      kind: "plus",
      className: "right-[6%] top-[8%] text-xl text-ink/[0.26] sm:text-2xl",
    },
    {
      kind: "plus",
      className: "left-[8%] bottom-[20%] hidden text-2xl text-ink/[0.26] sm:block",
    },
    {
      kind: "ring",
      className:
        "right-[12%] bottom-[24%] h-20 w-20 border-ink/[0.15] sm:h-24 sm:w-24",
      float: { x: -10, y: 12, duration: 32, delay: -17 },
    },
    {
      kind: "line",
      className:
        "left-[6%] top-[8%] h-px w-24 bg-gradient-to-r from-ink/[0.10] to-transparent",
    },
    {
      kind: "line",
      className:
        "right-[4%] bottom-[16%] h-32 w-px bg-gradient-to-t from-ink/[0.10] to-transparent",
    },
    {
      kind: "dot",
      className: "right-[10%] bottom-[10%] h-1.5 w-1.5 bg-ink/[0.24]",
    },
    {
      kind: "dot",
      className: "left-[10%] bottom-[8%] h-2 w-2 bg-ink/[0.28]",
    },
  ],
  certifications: [
    {
      kind: "orb",
      className:
        "left-1/2 top-[-30%] h-[46vh] w-[46vh] -translate-x-1/2 bg-[radial-gradient(circle,rgba(17,17,17,0.085),transparent_70%)]",
    },
    {
      kind: "ring",
      className:
        "right-[12%] top-[8%] h-20 w-20 border-ink/[0.15] sm:h-24 sm:w-24",
    },
    {
      kind: "square",
      className:
        "right-[8%] top-[24%] h-16 w-16 border-ink/[0.18] sm:h-20 sm:w-20",
      rotate: 12,
      float: { x: -12, y: 14, rotate: -3, duration: 28, delay: -8 },
    },
    {
      kind: "ring",
      className:
        "left-[6%] bottom-[22%] h-12 w-12 border-ink/[0.18] sm:h-14 sm:w-14",
      float: { x: 10, y: -12, duration: 24, delay: -13 },
    },
    {
      kind: "plus",
      className: "left-[8%] top-[12%] hidden text-2xl text-ink/[0.26] sm:block",
    },
    {
      kind: "plus",
      className: "right-[20%] bottom-[14%] hidden text-xl text-ink/[0.26] sm:block",
    },
    {
      kind: "line",
      className:
        "right-[6%] top-[8%] h-px w-24 bg-gradient-to-l from-ink/[0.10] to-transparent",
    },
    {
      kind: "line",
      className:
        "left-[3%] bottom-[10%] h-32 w-px bg-gradient-to-t from-ink/[0.10] to-transparent",
    },
    {
      kind: "dot",
      className: "left-[14%] top-[26%] h-2 w-2 bg-ink/[0.30]",
    },
    {
      kind: "dot",
      className: "right-[20%] bottom-[28%] h-1.5 w-1.5 bg-ink/[0.24]",
    },
  ],
  journey: [
    {
      kind: "orb",
      className:
        "right-[2%] bottom-[6%] h-72 w-72 bg-[radial-gradient(circle,rgba(17,17,17,0.075),transparent_70%)] sm:h-80 sm:w-80",
    },
    {
      kind: "ring",
      className:
        "-right-24 top-[18%] h-64 w-64 border-ink/[0.15] sm:-right-16 sm:h-[26rem] sm:w-[26rem]",
      float: { x: -18, y: 16, duration: 32, delay: -12 },
    },
    {
      kind: "ring",
      className:
        "left-[6%] top-[26%] h-16 w-16 border-ink/[0.15] sm:h-20 sm:w-20",
      float: { x: 10, y: -10, duration: 28, delay: -19 },
    },
    {
      kind: "square",
      className:
        "left-[3%] bottom-[18%] hidden h-14 w-14 border-ink/[0.13] sm:block",
      rotate: -10,
      float: { x: 12, y: -12, rotate: 4, duration: 26, delay: -5 },
    },
    {
      kind: "plus",
      className: "left-[8%] top-[14%] hidden text-2xl text-ink/[0.26] sm:block",
    },
    {
      kind: "plus",
      className: "right-[10%] bottom-[8%] hidden text-xl text-ink/[0.26] sm:block",
    },
    {
      kind: "line",
      className:
        "right-[6%] top-[12%] h-px w-24 bg-gradient-to-l from-ink/[0.10] to-transparent",
    },
    {
      kind: "line",
      className:
        "left-[2%] bottom-[28%] h-36 w-px bg-gradient-to-t from-ink/[0.10] to-transparent",
    },
    {
      kind: "dot",
      className: "right-[18%] top-[10%] h-2 w-2 bg-ink/[0.28]",
    },
    {
      kind: "dot",
      className: "left-[14%] bottom-[12%] h-1.5 w-1.5 bg-ink/[0.24]",
    },
  ],
  contact: [
    {
      kind: "orb",
      className:
        "left-1/2 top-[-10%] h-[60vh] w-[60vh] -translate-x-1/2 bg-[radial-gradient(circle,rgba(255,255,255,0.11),transparent_70%)]",
    },
    {
      kind: "ring",
      className:
        "-right-16 top-[22%] h-48 w-48 border-white/[0.20] sm:-right-10 sm:h-64 sm:w-64",
      float: { x: -16, y: 16, duration: 30, delay: -11 },
    },
    {
      kind: "ring",
      className:
        "left-[6%] top-[20%] h-16 w-16 border-white/[0.20] sm:h-20 sm:w-20",
      float: { x: 10, y: 12, duration: 28, delay: -8 },
    },
    {
      kind: "square",
      className:
        "left-[6%] bottom-[18%] h-16 w-16 border-white/[0.20] sm:h-24 sm:w-24",
      rotate: 12,
      float: { x: 12, y: -14, rotate: -4, duration: 27, delay: -7 },
    },
    {
      kind: "plus",
      className: "right-[10%] top-[12%] text-xl text-white/[0.30] sm:text-2xl",
    },
    {
      kind: "line",
      className:
        "left-[6%] right-[6%] top-[10%] h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent",
    },
    {
      kind: "line",
      className:
        "left-[3%] bottom-[20%] h-32 w-px bg-gradient-to-t from-white/[0.12] to-transparent",
    },
    {
      kind: "dot",
      className: "left-[16%] top-[30%] h-2 w-2 bg-white/[0.30]",
    },
    {
      kind: "dot",
      className: "right-[24%] bottom-[28%] h-1.5 w-1.5 bg-white/[0.24]",
    },
    {
      kind: "dot",
      className: "right-[16%] top-[34%] h-2 w-2 bg-white/[0.26]",
    },
  ],
  "get-in-touch": [
    {
      kind: "orb",
      className:
        "right-[2%] bottom-[6%] h-64 w-64 bg-[radial-gradient(circle,rgba(17,17,17,0.075),transparent_70%)] sm:h-80 sm:w-80",
    },
    {
      kind: "ring",
      className:
        "-right-20 top-[10%] h-56 w-56 border-ink/[0.15] sm:-right-12 sm:h-64 sm:w-64",
      float: { x: -14, y: 18, duration: 30, delay: -9 },
    },
    {
      kind: "ring",
      className:
        "-left-5 top-[22%] h-12 w-12 border-ink/[0.15] sm:-left-4 sm:h-16 sm:w-16",
      float: { x: 8, y: 10, duration: 28, delay: -16 },
    },
    {
      kind: "square",
      className:
        "left-[3%] top-[30%] hidden h-12 w-12 border-ink/[0.13] sm:block",
      rotate: 12,
      float: { x: 12, y: -12, rotate: -3, duration: 25, delay: -6 },
    },
    {
      kind: "plus",
      className: "right-[8%] top-[26%] hidden text-2xl text-ink/[0.26] sm:block",
    },
    {
      kind: "plus",
      className: "left-[12%] bottom-[10%] text-lg text-ink/[0.26] sm:text-xl",
    },
    {
      kind: "line",
      className:
        "right-[6%] top-[12%] h-px w-24 bg-gradient-to-l from-ink/[0.10] to-transparent",
    },
    {
      kind: "line",
      className:
        "left-[2%] bottom-[28%] h-32 w-px bg-gradient-to-t from-ink/[0.10] to-transparent",
    },
    {
      kind: "dot",
      className: "left-[10%] bottom-[14%] h-1.5 w-1.5 bg-ink/[0.24]",
    },
    {
      kind: "dot",
      className: "right-[14%] top-[30%] h-2 w-2 bg-ink/[0.28]",
    },
  ],
  guestbook: [
    {
      kind: "orb",
      className:
        "right-[-12%] bottom-[12%] h-72 w-72 bg-[radial-gradient(circle,rgba(17,17,17,0.075),transparent_70%)] sm:h-96 sm:w-96",
    },
    {
      kind: "ring",
      className:
        "-left-24 top-[14%] h-64 w-64 border-ink/[0.15] sm:-left-16 sm:h-80 sm:w-80",
      float: { x: 18, y: 14, duration: 32, delay: -13 },
    },
    {
      kind: "ring",
      className:
        "right-[10%] top-[34%] h-16 w-16 border-ink/[0.15] sm:h-20 sm:w-20",
      float: { x: -10, y: 12, duration: 30, delay: -18 },
    },
    {
      kind: "square",
      className:
        "right-[6%] top-[20%] h-12 w-12 border-ink/[0.13] sm:h-14 sm:w-14",
      rotate: -6,
      float: { x: -12, y: 16, rotate: 4, duration: 27, delay: -4 },
    },
    {
      kind: "plus",
      className: "left-[8%] bottom-[18%] hidden text-2xl text-ink/[0.26] sm:block",
    },
    {
      kind: "plus",
      className: "right-[18%] bottom-[12%] text-lg text-ink/[0.26] sm:text-xl",
    },
    {
      kind: "line",
      className:
        "left-[6%] top-[10%] h-px w-28 bg-gradient-to-r from-ink/[0.10] to-transparent",
    },
    {
      kind: "line",
      className:
        "right-[3%] bottom-[25%] h-36 w-px bg-gradient-to-t from-ink/[0.10] to-transparent",
    },
    {
      kind: "dot",
      className: "left-[12%] bottom-[16%] h-1.5 w-1.5 bg-ink/[0.24]",
    },
    {
      kind: "dot",
      className: "right-[14%] top-[12%] h-2 w-2 bg-ink/[0.28]",
    },
  ],
};

const KIND_CLASSES: Record<ShapeKind, string> = {
  orb: "rounded-full",
  ring: "rounded-full border-[1.5px]",
  square: "rounded-[2rem] border-[1.5px]",
  dot: "rounded-full",
  plus: "font-mono leading-none",
  line: "",
};

function shapeStyle(shape: Shape): CSSProperties | undefined {
  const style = {
    transform: shape.rotate ? `rotate(${shape.rotate}deg)` : undefined,
    ...(shape.float
      ? {
          animationDuration: `${Math.round(shape.float.duration * 0.8)}s`,
          animationDelay: `${shape.float.delay}s`,
          "--shape-x": `${Math.round(shape.float.x * 2)}px`,
          "--shape-y": `${Math.round(shape.float.y * 2)}px`,
          "--shape-rotate": `${shape.rotate ?? 0}deg`,
          "--shape-rotate-drift": `${Math.round((shape.float.rotate ?? 0) * 1.5)}deg`,
        }
      : {}),
  } as CSSProperties;

  return style;
}

export default function SectionBackdrop({
  variant,
}: {
  variant: SectionBackdropVariant;
}) {
  return (
    <div
      aria-hidden="true"
      data-section-backdrop={variant}
      className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden"
    >
      <div
        data-section-grid={variant === "contact" ? "dark" : "light"}
        className={`absolute inset-0 ${
          variant === "contact" ? "bg-grid-dark" : "bg-grid"
        }`}
      />
      {SHAPES[variant].map((shape, index) => (
        <div
          key={index}
          className={`absolute ${KIND_CLASSES[shape.kind]} ${shape.className} ${
            shape.float ? "shape-float" : ""
          }`}
          style={shapeStyle(shape)}
        >
          {shape.kind === "plus" ? "+" : null}
        </div>
      ))}
    </div>
  );
}
