"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";

// Mobile intensity factor (0.35 on small screens, 1.0 on desktop).
export function useMobileFactor() {
  const [factor, setFactor] = useState(1);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const apply = () => setFactor(mq.matches ? 0.35 : 1);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  return factor;
}

// Track a section's scroll progress (0 at top pinned, 1 when scrolled past).
export function useSectionScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  return { ref, progress: scrollYProgress };
}

// A single parallax layer. speed: 0.15 / 0.4 / 0.7 / 1.0
export function ParallaxLayer({
  progress,
  speed = 0.4,
  distance = 240,
  className,
  children,
}: {
  progress: MotionValue<number>;
  speed?: number;
  distance?: number;
  className?: string;
  children?: ReactNode;
}) {
  const reduce = useReducedMotion();
  const factor = useMobileFactor();
  const y = useTransform(progress, [0, 1], [0, -distance * speed * factor]);
  return (
    <motion.div
      aria-hidden="true"
      style={reduce ? undefined : { y, willChange: "transform" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
