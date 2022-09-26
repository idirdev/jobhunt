import Link from "next/link";
import { Job } from "@/lib/types";
import { formatSalary, timeAgo, getWorkModeBadgeClass, getJobTypeBadgeClass } from "@/lib/utils";
import CompanyBadge from "./CompanyBadge";

interface JobCardProps {
  job: Job;
  layout?: "grid" | "list";
}

export default function JobCard({ job, layout = "grid" }: JobCardProps) {
  const isGrid = layout === "grid";

  return (
    <Link href={`/jobs/${job.id}`} className="block group">
      <div
        className={`card p-5 relative ${
          job.featured ? "ring-2 ring-primary-500/20 border-primary-200" : ""
        } ${isGrid ? "" : "flex items-center gap-6"}`}
      >
        {/* Featured Badge */}
        {job.featured && (
          <div className="absolute -top-2.5 left-4">
            <span className="inline-flex items-center rounded-full bg-primary-600 px-2.5 py-0.5 text-xs font-semibold text-white shadow-sm">
              Featured
            </span>
          </div>
        )}

        {/* Card Body */}
        <div className={isGrid ? "" : "flex-1 flex items-center gap-6"}>
          {/* Company + Job Info */}
          <div className={isGrid ? "" : "flex items-center gap-4 flex-1 min-w-0"}>
            <div className={isGrid ? "mb-4" : ""}>
              <CompanyBadge company={job.company} size={isGrid ? "md" : "md"} />
            </div>

            <div className={isGrid ? "mt-3" : "flex-1 min-w-0"}>
              <h3
                className={`font-semibold text-gray-900 group-hover:text-primary-600 transition-colors truncate ${
                  isGrid ? "text-base" : "text-base"
                }`}
              >
                {job.title}
              </h3>

              {/* Location */}
              <div className="flex items-center gap-1.5 mt-1">
                <svg
                  className="h-3.5 w-3.5 text-gray-400 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                  />
                </svg>
                <span className="text-sm text-gray-500 truncate">{job.location}</span>
              </div>
            </div>
          </div>

          {/* Salary */}
          <div className={isGrid ? "mt-4" : "flex-shrink-0 text-right"}>
            <p className="text-sm font-semibold text-gray-900">
              {formatSalary(job.salary.min, job.salary.max, job.salary.currency)}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">per year</p>
          </div>
        </div>

        {/* Tags and Meta */}
        <div
          className={`flex items-center justify-between ${
            isGrid ? "mt-4 pt-4 border-t border-gray-100" : "mt-0 ml-6 flex-shrink-0"
          }`}
        >
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={getWorkModeBadgeClass(job.workMode)}>{job.workMode}</span>
            <span className={getJobTypeBadgeClass(job.type)}>{job.type}</span>
            {isGrid && job.tags.slice(0, 1).map((tag) => (
              <span key={tag} className="badge bg-gray-50 text-gray-600 ring-1 ring-inset ring-gray-200">
                {tag}
              </span>
            ))}
          </div>

          {isGrid && (
            <span className="text-xs text-gray-400 flex-shrink-0">{timeAgo(job.postedAt)}</span>
          )}
        </div>

        {!isGrid && (
          <div className="flex items-center gap-4 flex-shrink-0">
            <div className="flex items-center gap-1.5">
              <span className={getWorkModeBadgeClass(job.workMode)}>{job.workMode}</span>
              <span className={getJobTypeBadgeClass(job.type)}>{job.type}</span>
            </div>
            <span className="text-xs text-gray-400">{timeAgo(job.postedAt)}</span>
          </div>
        )}
      </div>
    </Link>
  );
}
