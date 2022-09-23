import { Job, Filters } from "./types";

/**
 * Format a salary range into a human-readable string.
 * Example: formatSalary(120000, 180000, "USD") => "$120K - $180K"
 */
export function formatSalary(min: number, max: number, currency: string = "USD"): string {
  const formatAmount = (amount: number): string => {
    if (amount >= 1000) {
      const k = amount / 1000;
      return k % 1 === 0 ? `${k}K` : `${k.toFixed(0)}K`;
    }
    return amount.toString();
  };

  const symbol = currency === "USD" ? "$" : currency === "EUR" ? "\u20AC" : currency;
  return `${symbol}${formatAmount(min)} - ${symbol}${formatAmount(max)}`;
}

/**
 * Convert an ISO date string to a human-readable "time ago" string.
 * Example: "2026-03-04T10:00:00Z" => "1 day ago"
 */
export function timeAgo(dateString: string): string {
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now.getTime() - date.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffWeeks = Math.floor(diffDays / 7);
  const diffMonths = Math.floor(diffDays / 30);

  if (diffMinutes < 1) return "Just now";
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return "1 day ago";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffWeeks === 1) return "1 week ago";
  if (diffWeeks < 4) return `${diffWeeks} weeks ago`;
  if (diffMonths === 1) return "1 month ago";
  return `${diffMonths} months ago`;
}

/**
 * Filter jobs based on the provided filter criteria.
 */
export function filterJobs(jobs: Job[], filters: Filters): Job[] {
  return jobs.filter((job) => {
    // Search filter: match against title, company name, tags, or description
    if (filters.search) {
      const query = filters.search.toLowerCase();
      const searchableText = [
        job.title,
        job.company.name,
        job.location,
        job.description,
        ...job.tags,
      ]
        .join(" ")
        .toLowerCase();

      if (!searchableText.includes(query)) {
        return false;
      }
    }

    // Location filter
    if (filters.location) {
      const locQuery = filters.location.toLowerCase();
      const jobLoc = job.location.toLowerCase();
      const workMode = job.workMode.toLowerCase();
      if (!jobLoc.includes(locQuery) && !workMode.includes(locQuery)) {
        return false;
      }
    }

    // Job type filter
    if (filters.types.length > 0 && !filters.types.includes(job.type)) {
      return false;
    }

    // Experience level filter
    if (filters.experiences.length > 0 && !filters.experiences.includes(job.experience)) {
      return false;
    }

    // Work mode filter
    if (filters.workModes.length > 0 && !filters.workModes.includes(job.workMode)) {
      return false;
    }

    // Salary range filter
    if (filters.salaryMin > 0 && job.salary.max < filters.salaryMin) {
      return false;
    }
    if (filters.salaryMax < 300000 && job.salary.min > filters.salaryMax) {
      return false;
    }

    return true;
  });
}

/**
 * Paginate an array of items.
 */
export function paginate<T>(items: T[], page: number, perPage: number): T[] {
  const start = (page - 1) * perPage;
  return items.slice(start, start + perPage);
}

/**
 * Generate a slug from a string.
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

/**
 * Clamp a number between min and max.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Get badge color class based on work mode.
 */
export function getWorkModeBadgeClass(mode: string): string {
  switch (mode) {
    case "Remote":
      return "badge-green";
    case "Hybrid":
      return "badge-purple";
    case "On-site":
      return "badge-blue";
    default:
      return "badge-blue";
  }
}

/**
 * Get badge color class based on job type.
 */
export function getJobTypeBadgeClass(type: string): string {
  switch (type) {
    case "Full-time":
      return "badge-blue";
    case "Part-time":
      return "badge-amber";
    case "Contract":
      return "badge-purple";
    case "Freelance":
      return "badge-green";
    case "Internship":
      return "badge-rose";
    default:
      return "badge-blue";
  }
}
