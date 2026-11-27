"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { ArrowIcon } from "@/components/SiteShell";
import type {
  ContributionCalendar,
  GitHubPullRequest,
  PullRequestResponse,
  PullRequestStatus,
} from "@/lib/github-types";

const statuses: Array<{ key: PullRequestStatus; label: string }> = [
  { key: "merged", label: "Merged" },
  { key: "open", label: "Open" },
  { key: "closed", label: "Closed" },
];

const weekdayLabels = ["", "Mon", "", "Wed", "", "Fri", ""];

async function fetchGitHubData<T>(path: string): Promise<T> {
  const response = await fetch(path, { cache: "no-store" });
  const result: unknown = await response.json();
  if (!response.ok) {
    const message = typeof result === "object" && result !== null && "error" in result && typeof result.error === "string"
      ? result.error
      : `GitHub request failed with status ${response.status}.`;
    throw new Error(message);
  }
  return result as T;
}

function ContributionSkeleton() {
  return (
    <div className="github-skeleton-calendar" role="status" aria-label="Loading GitHub contributions">
      {Array.from({ length: 53 * 7 }, (_, index) => (
        <span key={index} className="github-skeleton-cell" />
      ))}
    </div>
  );
}

function formatContributionDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

function relativeTime(date: string) {
  const seconds = Math.max(0, Math.floor((Date.now() - new Date(date).getTime()) / 1000));
  const units: Array<{ size: number; label: string }> = [
    { size: 31_536_000, label: "year" },
    { size: 2_592_000, label: "month" },
    { size: 86_400, label: "day" },
    { size: 3_600, label: "hour" },
    { size: 60, label: "minute" },
  ];
  const unit = units.find(({ size }) => seconds >= size);
  if (!unit) return "just now";
  const count = Math.floor(seconds / unit.size);
  return `${count} ${unit.label}${count === 1 ? "" : "s"} ago`;
}

function ContributionCalendarView({ calendar }: { calendar: ContributionCalendar }) {
  const monthPositions = calendar.months
    .map((month) => ({
      ...month,
      weekIndex: calendar.weeks.findIndex((week) =>
        week.contributionDays.some((day) => day.date.startsWith(month.firstDay.slice(0, 7))),
      ),
    }))
    .filter((month) => month.weekIndex >= 0);

  return (
    <div className="contribution-panel">
      <p className="contribution-total">
        <strong>{calendar.totalContributions.toLocaleString()}</strong> contributions in the last 12 months
      </p>
      <div className="contribution-calendar-scroll" tabIndex={0} aria-label="Scrollable contribution calendar">
        <div className="contribution-calendar">
          <div
            className="contribution-months"
            style={{ gridTemplateColumns: `repeat(${calendar.weeks.length}, minmax(8px, 1fr))` }}
            aria-hidden="true"
          >
            {monthPositions.map((month) => (
              <span key={month.firstDay} style={{ gridColumnStart: month.weekIndex + 1 }}>
                {month.name.slice(0, 3)}
              </span>
            ))}
          </div>
          <div className="contribution-calendar-body">
            <div className="contribution-weekday-labels" aria-hidden="true">
              {weekdayLabels.map((label, index) => <span key={index}>{label}</span>)}
            </div>
            <div
              className="contribution-weeks"
              role="img"
              aria-label={`Contribution calendar from ${calendar.from} through ${calendar.to}`}
            >
              {calendar.weeks.map((week) => (
                <div className="contribution-week" key={week.contributionDays[0]?.date}>
                  {week.contributionDays.map((day) => {
                    const countLabel = `${day.contributionCount} contribution${day.contributionCount === 1 ? "" : "s"}`;
                    const label = `${formatContributionDate(day.date)}: ${countLabel}`;
                    return (
                      <span
                        key={day.date}
                        className="contribution-cell"
                        data-level={day.contributionLevel}
                        title={label}
                        aria-label={label}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="contribution-legend" aria-label="Contribution intensity, less to more">
        <span>Less</span>
        {(["NONE", "FIRST_QUARTILE", "SECOND_QUARTILE", "THIRD_QUARTILE", "FOURTH_QUARTILE"] as const).map((level) => (
          <span key={level} className="contribution-cell" data-level={level} aria-hidden="true" />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}

function PullRequestCard({ pullRequest }: { pullRequest: GitHubPullRequest }) {
  const activityDate = pullRequest.mergedAt ?? (
    pullRequest.state === "closed" ? pullRequest.closedAt : pullRequest.createdAt
  ) ?? pullRequest.updatedAt;
  const activityLabel = pullRequest.state === "merged"
    ? "Merged"
    : pullRequest.state === "closed"
      ? "Closed"
      : "Opened";

  return (
    <li className="pull-request-item">
      <a className="pull-request-card" href={pullRequest.htmlUrl} target="_blank" rel="noreferrer noopener">
        <div className="pull-request-heading">
          <span className={`pull-request-status status-${pullRequest.state}`}>{pullRequest.state}</span>
          <span className="pull-request-repository">{pullRequest.repository} #{pullRequest.number}</span>
        </div>
        <h4 className="pull-request-title">{pullRequest.title}<ArrowIcon /></h4>
        <p className="pull-request-date">
          <time dateTime={activityDate} title={formatDate(activityDate)}>
            {activityLabel} {relativeTime(activityDate)}
          </time>
          <span aria-hidden="true"> · </span>
          <span>{formatDate(activityDate)}</span>
        </p>
      </a>
    </li>
  );
}

function PullRequestSkeleton() {
  return (
    <div className="pull-request-skeletons" role="status" aria-label="Loading pull requests">
      {Array.from({ length: 3 }, (_, index) => <span key={index} className="pull-request-skeleton" />)}
    </div>
  );
}

export default function ProofOfWorkSection() {
  const [calendar, setCalendar] = useState<ContributionCalendar | null>(null);
  const [pullRequestData, setPullRequestData] = useState<PullRequestResponse | null>(null);
  const [calendarError, setCalendarError] = useState<string | null>(null);
  const [pullRequestError, setPullRequestError] = useState<string | null>(null);
  const [calendarLoading, setCalendarLoading] = useState(true);
  const [pullRequestsLoading, setPullRequestsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<PullRequestStatus>("merged");

  const loadData = useCallback(async (refresh = false) => {
    setCalendarLoading(true);
    setPullRequestsLoading(true);
    setRefreshing(refresh);
    setCalendarError(null);
    setPullRequestError(null);
    const query = refresh ? "?refresh=1" : "";

    const [calendarResult, pullRequestsResult] = await Promise.allSettled([
      fetchGitHubData<ContributionCalendar>(`/api/github/contributions${query}`),
      fetchGitHubData<PullRequestResponse>(`/api/github/pull-requests${query}`),
    ]);

    if (calendarResult.status === "fulfilled") {
      setCalendar(calendarResult.value);
    } else {
      setCalendarError(calendarResult.reason instanceof Error ? calendarResult.reason.message : "Unable to load contribution data.");
    }

    if (pullRequestsResult.status === "fulfilled") {
      setPullRequestData(pullRequestsResult.value);
    } else {
      setPullRequestError(pullRequestsResult.reason instanceof Error ? pullRequestsResult.reason.message : "Unable to load pull requests.");
    }

    setCalendarLoading(false);
    setPullRequestsLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => {
    const initialLoad = window.setTimeout(() => void loadData(), 0);
    const refreshInterval = window.setInterval(() => void loadData(true), 60 * 60 * 1000);
    return () => {
      window.clearTimeout(initialLoad);
      window.clearInterval(refreshInterval);
    };
  }, [loadData]);

  const pullRequests = pullRequestData?.pullRequests[selectedStatus] ?? [];
  const distinctPullRequestError = pullRequestError && pullRequestError !== calendarError
    ? pullRequestError
    : null;

  return (
    <section id="proof-of-work" className="content-section proof-of-work-section" aria-label="Proof of work">
      <div className="mobile-section-heading">
        <h2>proof of work.</h2>
      </div>

      <div className="github-section-header">
        <h3 className="entry-title">GitHub Contributions</h3>
        <button
          className="github-refresh-button"
          type="button"
          onClick={() => void loadData(true)}
          disabled={refreshing}
          aria-label="Refresh GitHub contribution and pull request data"
        >
          <RefreshCw size={14} className={refreshing ? "refresh-icon spinning" : "refresh-icon"} aria-hidden="true" />
          {refreshing ? "Refreshing" : "Refresh"}
        </button>
      </div>

      {calendarLoading && !calendar ? (
        <div className="contribution-panel"><ContributionSkeleton /></div>
      ) : calendar ? (
        <ContributionCalendarView calendar={calendar} />
      ) : (
        <p className="github-error" role="alert">{calendarError}</p>
      )}
      {calendar && calendarError && <p className="github-error" role="alert">{calendarError}</p>}

      <h3 className="entry-title github-subheading">Open Source Contributions</h3>
      <div className="github-tabs" role="group" aria-label="Pull request status">
        {statuses.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            className={`github-tab${selectedStatus === key ? " active" : ""}`}
            aria-pressed={selectedStatus === key}
            onClick={() => setSelectedStatus(key)}
          >
            {label}
            {pullRequestData && <span className="github-tab-count">{pullRequestData.counts[key]}</span>}
          </button>
        ))}
      </div>

      {pullRequestData && distinctPullRequestError && (
        <p className="github-error" role="alert">{distinctPullRequestError}</p>
      )}
      {pullRequestsLoading && !pullRequestData ? (
        <PullRequestSkeleton />
      ) : distinctPullRequestError && !pullRequestData ? (
        <p className="github-error" role="alert">{distinctPullRequestError}</p>
      ) : pullRequests.length ? (
        <ul className="pull-request-list" aria-live="polite">
          {pullRequests.map((pullRequest) => (
            <PullRequestCard key={pullRequest.htmlUrl} pullRequest={pullRequest} />
          ))}
        </ul>
      ) : distinctPullRequestError ? (
        <p className="github-error" role="alert">{distinctPullRequestError}</p>
      ) : pullRequestData ? (
        <p className="github-empty-state">No {selectedStatus} pull requests found.</p>
      ) : null}
    </section>
  );
}
