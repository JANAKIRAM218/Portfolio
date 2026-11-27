import { revalidateTag } from "next/cache";
import {
  getTokenSetupError,
  githubFetch,
  GITHUB_PULL_REQUESTS_CACHE_TAG,
  parseGitHubError,
  toGitHubErrorResponse,
} from "@/lib/github-api";
import type { GitHubPullRequest, PullRequestResponse, PullRequestStatus } from "@/lib/github-types";

export const dynamic = "force-dynamic";

type SearchItem = {
  title: string;
  html_url: string;
  number: number;
  repository_url: string;
  state: "open" | "closed";
  created_at: string;
  closed_at: string | null;
  updated_at: string;
  pull_request?: { merged_at: string | null };
};

type SearchResponse = {
  total_count: number;
  items: SearchItem[];
};

const queries: Record<PullRequestStatus, string> = {
  merged: `is:pr author:JANAKIRAM218 is:merged`,
  open: `is:pr author:JANAKIRAM218 is:open`,
  closed: `is:pr author:JANAKIRAM218 is:closed -is:merged`,
};

function mapPullRequest(item: SearchItem): GitHubPullRequest {
  const mergedAt = item.pull_request?.merged_at ?? null;
  const state: PullRequestStatus = mergedAt ? "merged" : item.state;
  const repositoryParts = item.repository_url.split("/").filter(Boolean);

  return {
    title: item.title,
    htmlUrl: item.html_url,
    number: item.number,
    repository: repositoryParts.slice(-2).join("/"),
    state,
    createdAt: item.created_at,
    closedAt: item.closed_at,
    mergedAt,
    updatedAt: item.updated_at,
  };
}

async function searchPullRequests(query: string, token: string) {
  const params = new URLSearchParams({
    q: query,
    sort: "updated",
    order: "desc",
    per_page: "10",
  });
  const response = await githubFetch(
    `https://api.github.com/search/issues?${params.toString()}`,
    token,
    { cacheTag: GITHUB_PULL_REQUESTS_CACHE_TAG },
  );

  if (!response.ok) throw await parseGitHubError(response);
  const result = await response.json() as SearchResponse;
  return {
    count: result.total_count,
    pullRequests: result.items.map(mapPullRequest),
  };
}

export async function GET(request: Request) {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return getTokenSetupError();

  const refresh = new URL(request.url).searchParams.get("refresh") === "1";
  if (refresh) revalidateTag(GITHUB_PULL_REQUESTS_CACHE_TAG, { expire: 0 });

  try {
    const [merged, open, closed] = await Promise.all([
      searchPullRequests(queries.merged, token),
      searchPullRequests(queries.open, token),
      searchPullRequests(queries.closed, token),
    ]);

    const data: PullRequestResponse = {
      counts: {
        merged: merged.count,
        open: open.count,
        closed: closed.count,
      },
      pullRequests: {
        merged: merged.pullRequests,
        open: open.pullRequests,
        closed: closed.pullRequests,
      },
    };

    return Response.json(data, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return toGitHubErrorResponse(error);
  }
}
