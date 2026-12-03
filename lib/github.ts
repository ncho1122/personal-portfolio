import "server-only";
import type {
  ContributionDay,
  GitHubContributions,
  GitHubData,
  GitHubProfile,
  GitHubRepo,
} from "./types";

const API = "https://api.github.com";
const CONTRIBUTIONS_API = "https://github.com/users";
// Optional token (GITHUB_TOKEN env) raises rate limits on server. Never exposed to client.
const TOKEN = process.env.GITHUB_TOKEN;

async function gh<T>(path: string): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
    },
    // Revalidate hourly; keeps build fast and avoids rate limits.
    next: { revalidate: 3600 },
  });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} for ${path}`);
  }
  return res.json() as Promise<T>;
}

export async function getGitHubData(username: string): Promise<GitHubData> {
  try {
    const [profile, reposRaw] = await Promise.all([
      gh<GitHubProfile>(`/users/${username}`),
      gh<GitHubRepo[]>(`/users/${username}/repos?per_page=100&sort=updated&type=owner`),
    ]);

    // Filter out forks, empty repos, and the profile README repo.
    const repos = reposRaw
      .filter(
        (r) =>
          !r.fork &&
          !r.archived &&
          r.name.toLowerCase() !== username.toLowerCase() &&
          (r.description || r.language)
      )
      .sort((a, b) => {
        // Prioritize repos with a description, then stars, then recency.
        const score = (r: GitHubRepo) =>
          (r.description ? 1000 : 0) + r.stargazers_count * 10 + r.forks_count;
        return score(b) - score(a);
      });

    return { profile, repos, ok: true };
  } catch (e) {
    return {
      profile: null,
      repos: [],
      ok: false,
      error: e instanceof Error ? e.message : "Unknown error",
    };
  }
}

function parseContributionDays(html: string): ContributionDay[] {
  const tooltips = new Map<string, string>();
  const tooltipRe = /<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g;
  let match: RegExpExecArray | null;
  while ((match = tooltipRe.exec(html)) !== null) {
    tooltips.set(match[1], match[2]);
  }

  const days: ContributionDay[] = [];
  const cellRe = /<td\b([^>]*)>/g;
  while ((match = cellRe.exec(html)) !== null) {
    const attrs = match[1];
    const date = /\bdata-date="(\d{4}-\d{2}-\d{2})"/.exec(attrs)?.[1];
    if (!date) continue;

    const id = /\bid="([^"]+)"/.exec(attrs)?.[1];
    const levelRaw = Number(/\bdata-level="(\d)"/.exec(attrs)?.[1] ?? "0");
    const countRaw = id
      ? /^(\d+)\s+contribution/.exec((tooltips.get(id) ?? "").trim())?.[1]
      : undefined;

    days.push({
      date,
      count: countRaw ? Number(countRaw) : 0,
      level: Number.isFinite(levelRaw) ? Math.min(4, Math.max(0, levelRaw)) : 0,
    });
  }

  return days;
}

export async function getGitHubContributions(
  username: string
): Promise<GitHubContributions> {
  try {
    const res = await fetch(
      `${CONTRIBUTIONS_API}/${encodeURIComponent(username)}/contributions`,
      {
        headers: {
          Accept: "text/html",
          "User-Agent": "portfolio-contribution-graph",
        },
        // Same cadence as the REST data; keeps server load low.
        next: { revalidate: 3600 },
      }
    );
    if (!res.ok) {
      throw new Error(`GitHub contributions ${res.status}`);
    }

    const days = parseContributionDays(await res.text());
    if (days.length === 0) {
      throw new Error("GitHub contribution calendar not found");
    }

    return {
      days,
      total: days.reduce((sum, day) => sum + day.count, 0),
      ok: true,
    };
  } catch (e) {
    return {
      days: [],
      total: 0,
      ok: false,
      error: e instanceof Error ? e.message : "Unknown error",
    };
  }
}
