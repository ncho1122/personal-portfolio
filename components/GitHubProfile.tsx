import { ExternalLink, Github } from "lucide-react";
import { Reveal, MaskReveal } from "./motion";
import ContributionGraph from "./ContributionGraph";
import PacmanContributionGraph from "./PacmanContributionGraph";
import SectionBackdrop from "./SectionBackdrop";
import type { GitHubContributions } from "@/lib/types";

export default function GitHubProfile({
  data,
  username,
}: {
  data: GitHubContributions;
  username: string;
}) {
  return (
    <section id="github" className="relative overflow-hidden border-b border-line bg-paper">
      <SectionBackdrop variant="github" />
      <div className="relative z-10 mx-auto max-w-shell px-6 py-24 sm:py-32">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            03 — GitHub
          </p>
          <MaskReveal
            text="Contribution Graph."
            className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl"
          />
        </Reveal>

        <Reveal delay={0.05}>
          <PacmanContributionGraph
            username={username}
            fallback={
              data.ok ? (
                <ContributionGraph
                  days={data.days}
                  total={data.total}
                  username={username}
                />
              ) : (
                <div className="rounded-xl border border-dashed border-line bg-white p-8 text-center">
                  <Github className="mx-auto text-muted" size={28} />
                  <p className="mt-4 text-sm text-muted">
                    GitHub contribution data is temporarily unavailable.
                  </p>
                  <a
                    href={`https://github.com/${username}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white"
                  >
                    View profile on GitHub <ExternalLink size={14} />
                  </a>
                </div>
              )
            }
          />
        </Reveal>
      </div>
    </section>
  );
}
