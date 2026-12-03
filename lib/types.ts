export type GitHubProfile = {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  blog: string | null;
  location: string | null;
  public_repos: number;
  followers: number;
  following: number;
};

export type GitHubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  updated_at: string;
};

export type GitHubData = {
  profile: GitHubProfile | null;
  repos: GitHubRepo[];
  ok: boolean;
  error?: string;
};

export type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

export type GitHubContributions = {
  days: ContributionDay[];
  total: number;
  ok: boolean;
  error?: string;
};
