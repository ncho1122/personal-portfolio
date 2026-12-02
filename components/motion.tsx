"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Fragment, type ReactNode } from "react";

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
 * Word-level reveal for section headings only — the one place where splitting
 * text earns its keep. Words stay real text nodes, so screen readers and
 * search engines read the heading normally.
 */
export function RevealHeading({
  text,
  className,
  as = "h2",
  delay = 0,
}: {
  text: string;
  className?: string;
  as?: Tag;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const Comp = TAGS[as] as typeof motion.h2;
  const words = text.split(" ");

  if (reduce) {
    return <Comp className={className}>{text}</Comp>;
  }

  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.045, delayChildren: delay } },
      }}
    >
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <motion.span
            data-reveal=""
            className="inline-block"
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
            }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Comp>
  );
}
