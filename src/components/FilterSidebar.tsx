"use client";

import { Filters, JOB_TYPES, EXPERIENCE_LEVELS, WORK_MODES, JobType, ExperienceLevel, WorkMode } from "@/lib/types";

interface FilterSidebarProps {
  filters: Filters;
  totalResults: number;
  hasActiveFilters: boolean;
  onToggleType: (type: JobType) => void;
  onToggleExperience: (exp: ExperienceLevel) => void;
  onToggleWorkMode: (mode: WorkMode) => void;
  onSalaryChange: (min: number, max: number) => void;
  onReset: () => void;
}

const salaryRanges = [
  { label: "Any", min: 0, max: 300000 },
  { label: "$50K - $100K", min: 50000, max: 100000 },
  { label: "$100K - $150K", min: 100000, max: 150000 },
  { label: "$150K - $200K", min: 150000, max: 200000 },
  { label: "$200K+", min: 200000, max: 300000 },
];

export default function FilterSidebar({
  filters,
  totalResults,
  hasActiveFilters,
  onToggleType,
  onToggleExperience,
  onToggleWorkMode,
  onSalaryChange,
  onReset,
}: FilterSidebarProps) {
  const currentSalaryLabel = salaryRanges.find(
    (r) => r.min === filters.salaryMin && r.max === filters.salaryMax
  )?.label || "Any";

  return (
    <aside className="w-full lg:w-72 flex-shrink-0">
      <div className="sticky top-24 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
            <p className="text-sm text-gray-500 mt-0.5">
              {totalResults} job{totalResults !== 1 ? "s" : ""} found
            </p>
          </div>
          {hasActiveFilters && (
            <button
              onClick={onReset}
              className="text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
            >
              Clear all
            </button>
          )}
        </div>

        {/* Job Type */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Job Type</h3>
          <div className="space-y-2.5">
            {JOB_TYPES.map((type) => (
              <label
                key={type}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={filters.types.includes(type)}
                  onChange={() => onToggleType(type)}
                  className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 transition-colors"
                />
                <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                  {type}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Experience Level */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Experience Level</h3>
          <div className="space-y-2.5">
            {EXPERIENCE_LEVELS.map((exp) => (
              <label
                key={exp}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={filters.experiences.includes(exp)}
                  onChange={() => onToggleExperience(exp)}
                  className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 transition-colors"
                />
                <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                  {exp} Level
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Work Mode */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Work Mode</h3>
          <div className="space-y-2.5">
            {WORK_MODES.map((mode) => (
              <label
                key={mode}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={filters.workModes.includes(mode)}
                  onChange={() => onToggleWorkMode(mode)}
                  className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 transition-colors"
                />
                <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                  {mode}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Salary Range */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Salary Range</h3>
          <div className="space-y-2">
            {salaryRanges.map((range) => (
              <button
                key={range.label}
                onClick={() => onSalaryChange(range.min, range.max)}
                className={`w-full text-left rounded-lg px-3 py-2 text-sm transition-colors ${
                  currentSalaryLabel === range.label
                    ? "bg-primary-50 text-primary-700 font-medium"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
