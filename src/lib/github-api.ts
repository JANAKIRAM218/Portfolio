import "server-only";

export const GITHUB_USERNAME = "JANAKIRAM218";
export const GITHUB_CONTRIBUTIONS_CACHE_TAG = "github-contributions";
export const GITHUB_PULL_REQUESTS_CACHE_TAG = "github-pull-requests";
export const GITHUB_CACHE_SECONDS = 60 * 60;

export class GitHubApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "GitHubApiError";
  }
}

export function getTokenSetupError() {
  return Response.json(
    {
      error:
        "GitHub Proof of Work is not configured. Add GITHUB_TOKEN to .env.local (see .env.local.example), then restart the server.",
    },
    { status: 503, headers: { "Cache-Control": "no-store" } },
  );
}

export function createGitHubApiError(status: number, headers: Headers, detail: string) {
  const rateLimited =
    status === 429 ||
    (status === 403 && headers.get("x-ratelimit-remaining") === "0") ||
    /rate limit/i.test(detail);

  if (rateLimited) {
    const resetSeconds = Number(headers.get("x-ratelimit-reset"));
    const retryAt = Number.isFinite(resetSeconds) && resetSeconds > 0
      ? new Date(resetSeconds * 1000).toLocaleTimeString()
      : null;
    return new GitHubApiError(
      `GitHub API rate limit reached.${retryAt ? ` Try again after ${retryAt}.` : " Please try again later."}`,
      429,
    );
  }

  if (status === 401) {
    return new GitHubApiError(
      "GitHub rejected GITHUB_TOKEN. Check that it is valid and can read the required GitHub data.",
      503,
    );
  }

  if (status === 404) {
    return new GitHubApiError(`GitHub account ${GITHUB_USERNAME} was not found.`, 404);
  }

  return new GitHubApiError(
    detail || `GitHub API request failed with status ${status}.`,
    status >= 500 ? 502 : status,
  );
}

export async function parseGitHubError(response: Response) {
  let detail = "";
  try {
    const body: unknown = await response.json();
    if (typeof body === "object" && body !== null && "message" in body && typeof body.message === "string") {
      detail = body.message;
    }
  } catch {
    detail = "";
  }
  return createGitHubApiError(response.status, response.headers, detail);
}

export function toGitHubErrorResponse(error: unknown) {
  const message = error instanceof GitHubApiError
    ? error.message
    : `Unable to load GitHub data: ${error instanceof Error ? error.message : "an unexpected error occurred."}`;
  const status = error instanceof GitHubApiError ? error.status : 502;
  return Response.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

export function githubFetch(
  url: string,
  token: string,
  options: { method?: "GET" | "POST"; body?: string; cacheTag: string },
) {
  return fetch(url, {
    method: options.method ?? "GET",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
    },
    ...(options.body ? { body: options.body } : {}),
    cache: "force-cache",
    next: {
      revalidate: GITHUB_CACHE_SECONDS,
      tags: [options.cacheTag],
    },
  });
}

export function getDateRange() {
  const to = new Date();
  const from = new Date(to);
  from.setUTCFullYear(from.getUTCFullYear() - 1);
  return {
    from: from.toISOString().slice(0, 10),
    to: to.toISOString().slice(0, 10),
  };
}
