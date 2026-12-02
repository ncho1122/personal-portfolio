"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

// One easing curve for the whole site so motion reads as authored, not assembled.
export const EASE = [0.22, 1, 0.36, 1] as const;

// Re-triggers on every entry, in both scroll directions.
// The bottom inset forces an element to be meaningfully inside the viewport
// before it reveals, which is what stops boundary flicker.
export const VIEWPORT = { once: false, amount: 0.15, margin: "0px 0px -10% 0px" } as const;

const TAGS = {
  div: motion.div,
  li: motion.li,
  ul: motion.ul,
  ol: motion.ol,
  section: motion.section,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
} as const;

type Tag = keyof typeof TAGS;

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  className?: string;
  as?: Tag;
};

/** Fade + rise. Replays every time the element re-enters the viewport. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  x = 0,
  scale = 1,
  className,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const Comp = TAGS[as] as typeof motion.div;
  return (
    <Comp
      data-reveal=""
      className={className}
      initial={reduce ? false : { opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
}

/** Parent that staggers its RevealItem children on each viewport entry. */
export function RevealGroup({
  children,
  className,
  stagger = 0.08,
  delay = 0,
  as = "div",
  ...rest
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  as?: Tag;
} & Record<string, unknown>) {
  const reduce = useReducedMotion();
  const Comp = TAGS[as] as typeof motion.div;
  return (
    <Comp
      {...rest}
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={VIEWPORT}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {children}
    </Comp>
  );
}

export function RevealItem({
  children,
  className,
  y = 20,
  as = "div",
  ...rest
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  as?: Tag;
} & Record<string, unknown>) {
  const reduce = useReducedMotion();
  const Comp = TAGS[as] as typeof motion.div;
  return (
    <Comp
      {...rest}
      data-reveal=""
      className={className}
      variants={{
        hidden: reduce ? {} : { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
      }}
    >
      {children}
    </Comp>
  );
}

/**
 * Heading reveal behind a clipping mask: the line starts below its own box and
 * rises into place. The wrapper owns the overflow clip and carries a little
 * bottom padding so descenders (g, y, p) are never cut off.
 *
 * Pass `lines` only when the heading has deliberate line breaks worth
 * staggering; otherwise one mask for the whole heading reads calmer.
 */
export function MaskReveal({
  text,
  lines,
  className,
  as = "h2",
  delay = 0,
  stagger = 0.09,
}: {
  text?: string;
  lines?: string[];
  className?: string;
  as?: Tag;
  delay?: number;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  const Comp = TAGS[as] as typeof motion.h2;
  const rows = lines && lines.length > 0 ? lines : text ? [text] : [];

  // The DOM stays identical whether or not motion is reduced — only the
  // variant values change. Branching the markup here would desync the server
  // render from the client and throw a hydration error.
  return (
    <Comp
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={VIEWPORT}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {rows.map((row, i) => (
        <span key={i} className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
          <motion.span
            data-reveal=""
            className="block will-change-transform"
            variants={{
              hidden: reduce ? { y: "0%", opacity: 1 } : { y: "115%", opacity: 0 },
              show: {
                y: "0%",
                opacity: 1,
                transition: { duration: 0.85, ease: EASE },
              },
            }}
          >
            {row}
          </motion.span>
        </span>
      ))}
    </Comp>
  );
}
