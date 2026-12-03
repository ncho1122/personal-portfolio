"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { VIEWPORT } from "./motion";
import { Star, GitFork, ArrowUpRight, Github, FolderGit2 } from "lucide-react";
import { Reveal, MaskReveal } from "./motion";
import SectionBackdrop from "./SectionBackdrop";
import type { GitHubData, GitHubRepo } from "@/lib/types";

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Go: "#00ADD8",
  Rust: "#dea584",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
  Java: "#b07219",
  "C++": "#f34b7d",
};

function RepoCard({ repo, index }: { repo: GitHubRepo; index: number }) {
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.02, 1.08]);
  return (
    <motion.article
      ref={cardRef}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.55, delay: (index % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-[0_16px_40px_-24px_rgba(0,0,0,0.35)]"
    >
      {/* Visual preview — uses GitHub social preview image */}
      <a
        href={repo.html_url}
        target="_blank"
        rel="noreferrer"
        className="relative block aspect-[16/10] overflow-hidden border-b border-line bg-paper"
        aria-label={`View ${repo.name} on GitHub`}
      >
        <motion.div
          style={reduce ? undefined : { y: imgY, scale: imgScale, willChange: "transform" }}
          className="absolute inset-0"
        >
          <Image
            src={`https://opengraph.githubassets.com/1/ncho1122/${repo.name}`}
            alt={`Preview of ${repo.name}`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
          />
        </motion.div>
        <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
          <ArrowUpRight size={16} />
        </span>
      </a>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight text-ink">
            {repo.name}
          </h3>
          <div className="flex shrink-0 items-center gap-3 pt-1 text-xs text-muted">
            {repo.stargazers_count > 0 && (
              <span className="inline-flex items-center gap-1">
                <Star size={13} /> {repo.stargazers_count}
              </span>
            )}
            {repo.forks_count > 0 && (
              <span className="inline-flex items-center gap-1">
                <GitFork size={13} /> {repo.forks_count}
              </span>
            )}
          </div>
        </div>

        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
          {repo.description || "No description provided."}
        </p>

        {repo.topics.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {repo.topics.slice(0, 4).map((t) => (
              <li
                key={t}
                className="rounded-full border border-line bg-paper px-2.5 py-0.5 text-xs text-muted"
              >
                {t}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
          <span className="inline-flex items-center gap-2 text-xs text-muted">
            {repo.language ? (
              <>
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: LANG_COLORS[repo.language] || "#999" }}
                />
                {repo.language}
              </>
            ) : (
              "—"
            )}
          </span>
          <div className="flex items-center gap-4 text-sm">
            {repo.homepage && (
              <a
                href={repo.homepage}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center font-medium text-ink underline-offset-4 hover:underline"
              >
                Live
              </a>
            )}
            <a
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 font-medium text-ink underline-offset-4 hover:underline"
            >
              <Github size={14} /> Code
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects({ data }: { data: GitHubData }) {
  const repos = data.repos;

  return (
    <section id="projects" className="relative overflow-hidden border-b border-line">
      <SectionBackdrop variant="projects" />
      <div className="relative z-10 mx-auto max-w-shell px-6 py-24 sm:py-32">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                04 — Projects
              </p>
              <MaskReveal
                text="Selected work."
                className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl"
              />
            </div>
            <p className="max-w-xs text-sm text-muted">
              Pulled live from my public GitHub repositories.
            </p>
          </div>
        </Reveal>

        {repos.length > 0 ? (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo, i) => (
              <RepoCard key={repo.id} repo={repo} index={i} />
            ))}
          </div>
        ) : (
          <Reveal delay={0.05}>
            <div className="mt-14 rounded-xl border border-dashed border-line bg-paper p-12 text-center">
              <FolderGit2 className="mx-auto text-muted" size={30} />
              <h3 className="mt-4 text-lg font-semibold">No public projects yet</h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                {data.ok
                  ? "My public repositories will appear here automatically once they're published. Check back soon."
                  : "Projects couldn't be loaded right now. Please check back later."}
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
