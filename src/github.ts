import type { GithubRepository } from "./types.ts";

interface GithubSearchResponse {
  items?: Array<{
    full_name: string;
    html_url: string;
    description: string | null;
    stargazers_count: number;
    forks_count: number;
    open_issues_count: number;
    language: string | null;
    license: { spdx_id?: string } | null;
    topics?: string[];
    updated_at: string;
    pushed_at: string;
    archived: boolean;
  }>;
  message?: string;
}

function repoScore(item: NonNullable<GithubSearchResponse["items"]>[number], rank: number): { score: number; riskFlags: string[] } {
  const riskFlags: string[] = [];
  const daysSincePush = Math.max(0, (Date.now() - Date.parse(item.pushed_at)) / 86_400_000);
  let score = Math.min(45, Math.log10(item.stargazers_count + 1) * 12);
  score += Math.max(0, 30 - daysSincePush / 12);
  score += item.license?.spdx_id && item.license.spdx_id !== "NOASSERTION" ? 12 : 0;
  score += Math.min(8, (item.topics?.length ?? 0));
  score += Math.max(0, 24 - rank * 2);
  if (item.archived) {
    score -= 80;
    riskFlags.push("archived");
  }
  if (daysSincePush > 365) riskFlags.push("inactive-over-1y");
  if (!item.license?.spdx_id || item.license.spdx_id === "NOASSERTION") riskFlags.push("license-unclear");
  if (item.stargazers_count < 50) riskFlags.push("low-adoption");
  return { score: Math.round(score * 10) / 10, riskFlags };
}

export async function searchGithub(query: string, limit = 10): Promise<GithubRepository[]> {
  const safeLimit = Math.min(Math.max(limit, 1), 30);
  const q = `${query} agent in:name,description archived:false`;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "agent-kit-router"
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const response = await fetch(`https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&per_page=${safeLimit}`, { headers });
  const body = await response.json() as GithubSearchResponse;
  if (!response.ok) throw new Error(`GitHub API ${response.status}: ${body.message ?? "request failed"}`);
  return (body.items ?? []).map((item, index) => {
    const scored = repoScore(item, index);
    return {
      fullName: item.full_name,
      url: item.html_url,
      description: item.description ?? "",
      stars: item.stargazers_count,
      forks: item.forks_count,
      openIssues: item.open_issues_count,
      language: item.language,
      license: item.license?.spdx_id ?? null,
      topics: item.topics ?? [],
      updatedAt: item.updated_at,
      pushedAt: item.pushed_at,
      archived: item.archived,
      score: scored.score,
      riskFlags: scored.riskFlags
    };
  }).sort((a, b) => b.score - a.score);
}
