"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  X,
  ExternalLink,
  Download,
  Award,
  CalendarDays,
  Building2,
  BadgeCheck,
  ArrowUpRight,
} from "lucide-react";
import type { Certificate } from "@/data/certificates";

function formatDate(iso: string) {
  const d = new Date(iso + "T00:00:00");
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

function CertificateCard({
  cert,
  index,
  onOpen,
}: {
  cert: Certificate;
  index: number;
  onOpen: () => void;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-[0_18px_44px_-26px_rgba(0,0,0,0.4)]"
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Preview ${cert.title}`}
        className="relative block aspect-[4/3] w-full overflow-hidden border-b border-line bg-paper"
      >
        <Image
          src={cert.image}
          alt={`${cert.title} certificate`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-[1.03]"
        />
        <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
          <ArrowUpRight size={16} />
        </span>
        <span className="absolute left-3 top-3 rounded-full border border-line bg-white/90 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-muted backdrop-blur">
          {cert.category}
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-semibold leading-snug tracking-tight text-ink">
          {cert.title}
        </h3>
        <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-muted">
          <Building2 size={14} /> {cert.issuer}
        </p>
        <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted">
          <CalendarDays size={13} /> {formatDate(cert.date)}
        </p>

        <div className="mt-4 flex items-center gap-2 border-t border-line pt-4">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-medium text-white transition-transform hover:-translate-y-0.5"
          >
            View Certificate
          </button>
          {cert.pdf && (
            <a
              href={cert.pdf}
              download
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-line px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-ink"
            >
              <Download size={14} /> PDF
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function CertificateModal({
  cert,
  onClose,
}: {
  cert: Certificate;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      // simple focus trap
      if (e.key === "Tab" && panelRef.current) {
        const nodes = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
    >
      <button
        type="button"
        aria-label="Close preview"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-ink/60 backdrop-blur-sm"
        tabIndex={-1}
      />

      <motion.div
        ref={panelRef}
        initial={reduce ? false : { opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line bg-white px-5 py-4">
          <div className="min-w-0">
            <h2 id="cert-modal-title" className="truncate text-base font-semibold text-ink">
              {cert.title}
            </h2>
            <p className="mt-0.5 truncate text-xs text-muted">
              {cert.issuer} · {formatDate(cert.date)}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors hover:border-ink"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto bg-paper p-4 sm:p-6">
          <div className="relative mx-auto w-full overflow-hidden rounded-lg border border-line bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cert.image}
              alt={`${cert.title} certificate`}
              className="h-auto w-full object-contain"
            />
          </div>

          <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-line bg-white p-3">
              <dt className="text-[11px] uppercase tracking-wider text-muted">Issuer</dt>
              <dd className="mt-1 text-sm text-ink">{cert.issuer}</dd>
            </div>
            <div className="rounded-lg border border-line bg-white p-3">
              <dt className="text-[11px] uppercase tracking-wider text-muted">Date</dt>
              <dd className="mt-1 text-sm text-ink">{formatDate(cert.date)}</dd>
            </div>
            <div className="rounded-lg border border-line bg-white p-3">
              <dt className="text-[11px] uppercase tracking-wider text-muted">Category</dt>
              <dd className="mt-1 text-sm text-ink">{cert.category}</dd>
            </div>
            {cert.credentialId && (
              <div className="rounded-lg border border-line bg-white p-3">
                <dt className="text-[11px] uppercase tracking-wider text-muted">Credential ID</dt>
                <dd className="mt-1 break-all font-mono text-sm text-ink">{cert.credentialId}</dd>
              </div>
            )}
          </dl>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-line bg-white px-5 py-4">
          {cert.verificationUrl && (
            <a
              href={cert.verificationUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-medium text-white transition-transform hover:-translate-y-0.5"
            >
              <BadgeCheck size={14} /> Verify credential
              <ExternalLink size={12} />
            </a>
          )}
          {cert.pdf && (
            <>
              <a
                href={cert.pdf}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-ink"
              >
                <ExternalLink size={14} /> Open PDF
              </a>
              <a
                href={cert.pdf}
                download
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-ink"
              >
                <Download size={14} /> Download PDF
              </a>
            </>
          )}
          <button
            type="button"
            onClick={onClose}
            className="ml-auto inline-flex min-h-[40px] items-center rounded-full px-4 py-2 text-xs font-medium text-muted transition-colors hover:text-ink"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function CertificateGallery({ items }: { items: Certificate[] }) {
  const [active, setActive] = useState<string>("All");
  const [selected, setSelected] = useState<Certificate | null>(null);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(items.map((c) => c.category))).sort()],
    [items]
  );

  const filtered = useMemo(
    () => (active === "All" ? items : items.filter((c) => c.category === active)),
    [items, active]
  );

  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-shell px-6 py-16 sm:py-24">
        {/* Filter bar */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const isActive = cat === active;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                aria-pressed={isActive}
                className={`inline-flex min-h-[40px] items-center rounded-full border px-4 py-2 text-sm transition-colors ${
                  isActive
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-white text-muted hover:border-ink hover:text-ink"
                }`}
              >
                {cat}
                <span className={`ml-2 font-mono text-xs ${isActive ? "text-white/60" : "text-muted/70"}`}>
                  {cat === "All" ? items.length : items.filter((c) => c.category === cat).length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((cert, i) => (
              <CertificateCard
                key={cert.id}
                cert={cert}
                index={i}
                onOpen={() => setSelected(cert)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-xl border border-dashed border-line bg-paper p-12 text-center">
            <Award className="mx-auto text-muted" size={30} />
            <h3 className="mt-4 text-lg font-semibold">No certificates in this category</h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted">
              Try another category, or check back soon.
            </p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <CertificateModal cert={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
