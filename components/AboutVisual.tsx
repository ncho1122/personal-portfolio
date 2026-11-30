"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useMobileFactor } from "./parallax";

const cards = [
  { k: "01", t: "Frontend", d: "Interfaces that feel effortless" },
  { k: "02", t: "Backend", d: "Systems that hold up under load" },
  { k: "03", t: "AI & Automation", d: "Ideas that run themselves" },
];

export default function AboutVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const factor = useMobileFactor();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [40 * factor, -40 * factor]);
  const y2 = useTransform(scrollYProgress, [0, 1], [72 * factor, -72 * factor]);
  const y3 = useTransform(scrollYProgress, [0, 1], [104 * factor, -104 * factor]);
  const ys = [y1, y2, y3];

  return (
    <div ref={ref} className="relative h-[360px] w-full sm:h-[400px]">
      {cards.map((c, i) => (
        <motion.div
          key={c.k}
          style={reduce ? undefined : { y: ys[i], willChange: "transform" }}
          className={`absolute w-[74%] rounded-xl border border-line bg-white p-5 shadow-[0_10px_30px_-24px_rgba(0,0,0,0.4)] ${
            i === 0
              ? "left-0 top-0"
              : i === 1
              ? "right-0 top-[26%]"
              : "left-[6%] bottom-0"
          }`}
        >
          <div className="flex items-baseline justify-between">
            <span className="font-mono text-xs text-muted">{c.k}</span>
            <span className="h-px w-10 bg-line" />
          </div>
          <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">{c.t}</h3>
          <p className="mt-1 text-sm text-muted">{c.d}</p>
        </motion.div>
      ))}
    </div>
  );
}
