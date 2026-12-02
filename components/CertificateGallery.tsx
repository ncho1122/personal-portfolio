"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import type { Certificate } from "@/data/certificates";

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
      className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-[0_18px_44px_-26px_rgba(0,0,0,0.35)]"
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label="View certificate"
        className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-line bg-white"
      >
        <Image
          src={cert.image}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-all duration-500 group-hover:opacity-100 group-hover:scale-[1.03]"
        />
      </button>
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
    >
      <button
        type="button"
        aria-label="Close certificate lightbox"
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
        <div className="flex-1 overflow-y-auto bg-paper p-4 sm:p-6">
          <div className="relative mx-auto w-full overflow-hidden rounded-lg border border-line bg-white">
            <img
              src={cert.image}
              alt=""
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function CertificateGallery({ items }: { items: Certificate[] }) {
  const [active, setActive] = useState<string>("All");
  const [selected, setSelected] = useState<Certificate | null>(null);

  // Always show all certificates, no category filtering
  const filtered = items;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((cert, i) => (
          <CertificateCard
            key={cert.id}
            cert={cert}
            index={i}
            onOpen={() => setSelected(cert)}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-muted">
          No certificates yet. Add entries to data/certificates.ts.
        </p>
      )}

      <AnimatePresence>
        {selected && (
          <CertificateModal cert={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
