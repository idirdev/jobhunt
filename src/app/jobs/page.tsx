"use client";

import SearchBar from "@/components/SearchBar";
import FilterSidebar from "@/components/FilterSidebar";
import JobList from "@/components/JobList";
import { useJobs } from "@/hooks/useJobs";

export default function JobsPage() {
  const {
    jobs,
    filters,
    pagination,
    viewMode,
    totalResults,
    hasActiveFilters,
    setSearch,
    setLocation,
    toggleType,
    toggleExperience,
    toggleWorkMode,
    setSalaryRange,
    resetFilters,
    goToPage,
    setViewMode,
  } = useJobs();

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Browse Jobs
            </h1>
            <p className="mt-1 text-gray-500">
              Discover your next career move from {totalResults} available positions
            </p>
          </div>

          <SearchBar
            onSearch={setSearch}
            onLocationChange={setLocation}
            initialQuery={filters.search}
            initialLocation={filters.location}
            variant="compact"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <FilterSidebar
            filters={filters}
            totalResults={totalResults}
            hasActiveFilters={hasActiveFilters}
            onToggleType={toggleType}
            onToggleExperience={toggleExperience}
            onToggleWorkMode={toggleWorkMode}
            onSalaryChange={setSalaryRange}
            onReset={resetFilters}
          />

          {/* Job Listings */}
          <JobList
            jobs={jobs}
            viewMode={viewMode}
            pagination={pagination}
            onViewModeChange={setViewMode}
            onPageChange={goToPage}
          />
        </div>
      </div>
    </div>
  );
}
