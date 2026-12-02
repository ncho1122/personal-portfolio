import Image from "next/image";
import { Github, MapPin, Users, BookMarked, ExternalLink } from "lucide-react";
import { Reveal, RevealHeading } from "./motion";
import type { GitHubData } from "@/lib/types";

export default function GitHubProfile({ data }: { data: GitHubData }) {
  const p = data.profile;

  return (
    <section id="github" className="border-b border-line bg-paper">
      <div className="mx-auto max-w-shell px-6 py-24 sm:py-32">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            03 — GitHub
          </p>
          <RevealHeading
            text="Open source & activity."
            className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl"
          />
        </Reveal>

        {!data.ok || !p ? (
          <Reveal delay={0.05}>
            <div className="mt-12 rounded-xl border border-dashed border-line bg-white p-8 text-center">
              <Github className="mx-auto text-muted" size={28} />
              <p className="mt-4 text-sm text-muted">
                GitHub data is temporarily unavailable. You can still reach me
                directly via the links below.
              </p>
              <a
                href={`https://github.com/${"ncho1122"}`}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white"
              >
                Visit GitHub <ExternalLink size={14} />
              </a>
            </div>
          </Reveal>
        ) : (
          <Reveal delay={0.05}>
            <div className="mt-12 grid gap-8 rounded-xl border border-line bg-white p-7 sm:p-9 md:grid-cols-[auto_1fr] md:items-center">
              <Image
                src={p.avatar_url}
                alt={`${p.login} GitHub avatar`}
                width={128}
                height={128}
                className="h-28 w-28 rounded-full border border-line"
                priority
              />
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-2xl font-semibold tracking-tight">
                    {p.name || p.login}
                  </h3>
                  <span className="rounded-full border border-line bg-paper px-2.5 py-0.5 font-mono text-xs text-muted">
                    @{p.login}
                  </span>
                </div>
                {p.bio && <p className="mt-3 max-w-xl text-muted">{p.bio}</p>}

                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm text-ink">
                  <span className="inline-flex items-center gap-2">
                    <BookMarked size={16} className="text-muted" />
                    {p.public_repos} public repos
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Users size={16} className="text-muted" />
                    {p.followers} followers · {p.following} following
                  </span>
                  {p.location && (
                    <span className="inline-flex items-center gap-2">
                      <MapPin size={16} className="text-muted" />
                      {p.location}
                    </span>
                  )}
                </div>

                <a
                  href={p.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-ink underline-offset-4 hover:underline"
                >
                  View profile on GitHub <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
