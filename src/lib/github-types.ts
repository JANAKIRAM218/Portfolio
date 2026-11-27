export type ContributionLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

export type ContributionDay = {
  date: string;
  weekday: number;
  contributionCount: number;
  contributionLevel: ContributionLevel;
};

export type ContributionCalendar = {
  totalContributions: number;
  weeks: Array<{ contributionDays: ContributionDay[] }>;
  months: Array<{ name: string; firstDay: string; totalWeeks: number }>;
  from: string;
  to: string;
};

export type PullRequestStatus = "merged" | "open" | "closed";

export type GitHubPullRequest = {
  title: string;
  htmlUrl: string;
  number: number;
  repository: string;
  state: PullRequestStatus;
  createdAt: string;
  closedAt: string | null;
  mergedAt: string | null;
  updatedAt: string;
};

export type PullRequestResponse = {
  counts: Record<PullRequestStatus, number>;
  pullRequests: Record<PullRequestStatus, GitHubPullRequest[]>;
};
