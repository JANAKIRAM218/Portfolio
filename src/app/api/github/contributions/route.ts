import { revalidateTag } from "next/cache";
import {
  createGitHubApiError,
  getDateRange,
  getTokenSetupError,
  githubFetch,
  GITHUB_CONTRIBUTIONS_CACHE_TAG,
  GITHUB_USERNAME,
  parseGitHubError,
  toGitHubErrorResponse,
} from "@/lib/github-api";
import type { ContributionCalendar } from "@/lib/github-types";

export const dynamic = "force-dynamic";

type GraphQLResponse = {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: Omit<ContributionCalendar, "from" | "to">;
      };
    } | null;
  };
  errors?: Array<{ message: string }>;
};

const query = `
  query ContributionCalendar($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              weekday
              contributionCount
              contributionLevel
            }
          }
          months {
            name
            firstDay
            totalWeeks
          }
        }
      }
    }
  }
`;

export async function GET(request: Request) {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return getTokenSetupError();

  const refresh = new URL(request.url).searchParams.get("refresh") === "1";
  if (refresh) revalidateTag(GITHUB_CONTRIBUTIONS_CACHE_TAG, { expire: 0 });

  try {
    const range = getDateRange();
    const response = await githubFetch("https://api.github.com/graphql", token, {
      method: "POST",
      cacheTag: GITHUB_CONTRIBUTIONS_CACHE_TAG,
      body: JSON.stringify({
        query,
        variables: {
          login: GITHUB_USERNAME,
          from: `${range.from}T00:00:00Z`,
          to: `${range.to}T23:59:59Z`,
        },
      }),
    });
    const payload = await response.json() as GraphQLResponse;

    if (!response.ok) throw await parseGitHubError(response);
    if (payload.errors?.length) {
      throw createGitHubApiError(
        response.status,
        response.headers,
        payload.errors.map((error) => error.message).join(" "),
      );
    }

    const calendar = payload.data?.user?.contributionsCollection?.contributionCalendar;
    if (!calendar) {
      throw createGitHubApiError(404, response.headers, `No contribution calendar was returned for ${GITHUB_USERNAME}.`);
    }

    return Response.json(
      { ...calendar, ...range } satisfies ContributionCalendar,
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return toGitHubErrorResponse(error);
  }
}
