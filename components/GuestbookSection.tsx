import { Reveal, MaskReveal } from "./motion";
import SectionBackdrop from "./SectionBackdrop";
import Guestbook from "./Guestbook";

export default function GuestbookSection() {
  return (
    <section id="guestbook" className="relative overflow-hidden border-b border-line">
      <SectionBackdrop variant="guestbook" />
      <div className="relative z-10 mx-auto max-w-shell px-6 py-24 sm:py-32">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">09 — Guestbook</p>
          <MaskReveal
            text="Leave your mark."
            className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl"
          />
          <p className="mt-4 max-w-xl text-muted">
            A little guestbook — say hi, share a thought, or leave some feedback.
          </p>
        </Reveal>
        <div className="mt-12">
          <Guestbook />
        </div>
      </div>
    </section>
  );
}
