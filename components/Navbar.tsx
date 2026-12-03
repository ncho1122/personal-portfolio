"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Certifications", href: "/#certifications", id: "certifications" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

const ACTIVE_LINE = 0.35;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>(links[0].id);
  const reduce = useReducedMotion();

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const updateActive = () => {
      const scrollY = window.scrollY;
      const viewport = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY + viewport >= docHeight - 2) {
        setActive(sections[sections.length - 1].id);
        return;
      }

      const line = scrollY + viewport * ACTIVE_LINE;
      let current = sections[0].id;
      for (const section of sections) {
        const top = section.getBoundingClientRect().top + scrollY;
        if (top <= line) current = section.id;
      }
      setActive(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const linkClass = (id: string) =>
    `relative rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
      active === id ? "bg-ink/10 text-ink" : "text-ink/60 hover:text-ink"
    }`;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-5">
      <nav
        aria-label="Primary"
        className="pointer-events-auto relative flex h-12 w-max max-w-[calc(100vw-2rem)] items-center justify-center rounded-full border border-white/60 bg-white/65 px-2 shadow-[0_1px_0_0_rgba(255,255,255,0.7)_inset,0_10px_30px_-14px_rgba(17,17,17,0.28),0_2px_6px_-3px_rgba(17,17,17,0.1)] backdrop-blur-xl md:h-[58px] md:px-3"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent"
        />

        <ul className="relative hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.id ? "page" : undefined}
                className={linkClass(l.id)}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="relative flex h-10 min-w-[96px] items-center justify-center gap-2 rounded-full px-4 text-sm font-medium text-ink transition-colors hover:bg-ink/5 md:hidden"
        >
          {open ? <X size={17} /> : <Menu size={17} />}
          <span>{open ? "Close" : "Menu"}</span>
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={reduce ? false : { opacity: 0, y: -4, x: "-50%" }}
              animate={{ opacity: 1, y: 0, x: "-50%" }}
              exit={{ opacity: 0, y: -4, x: "-50%" }}
              transition={{ duration: 0.15 }}
              className="absolute left-1/2 top-full mt-2 w-[min(18rem,calc(100vw-2rem))] rounded-2xl border border-white/60 bg-white/90 p-1.5 shadow-[0_1px_0_0_rgba(255,255,255,0.7)_inset,0_16px_40px_-20px_rgba(17,17,17,0.35)] backdrop-blur-xl md:hidden"
            >
              <ul className="flex flex-col gap-0.5">
                {links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={active === l.id ? "page" : undefined}
                      className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        active === l.id ? "bg-ink/10 text-ink" : "text-ink/60 hover:bg-ink/5 hover:text-ink"
                      }`}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
