import { Reveal, MaskReveal } from "./motion";
import SectionBackdrop from "./SectionBackdrop";
import ContactForm from "./ContactForm";

export default function GetInTouch() {
  return (
    <section id="get-in-touch" className="relative overflow-hidden border-b border-line bg-paper">
      <SectionBackdrop variant="get-in-touch" />
      <div className="relative z-10 mx-auto max-w-shell px-6 py-24 sm:py-32">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">08 — Get in Touch</p>
          <MaskReveal
            text="Send me a message."
            className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl"
          />
          <p className="mt-4 max-w-xl text-muted">
            Have a project in mind or just want to say hello? Drop a message and it lands straight in my inbox.
          </p>
        </Reveal>
        <div className="mt-12 max-w-2xl">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
