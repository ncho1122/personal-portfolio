import "server-only";
import type { GitHubData, GitHubProfile, GitHubRepo } from "./types";

const API = "https://api.github.com";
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
