"use client";

import { useState, useMemo, useCallback } from "react";
import { Job, Filters, PaginationState, ViewMode, DEFAULT_FILTERS, JobType, ExperienceLevel, WorkMode } from "@/lib/types";
import { filterJobs, paginate } from "@/lib/utils";
import { getAllJobs } from "@/lib/jobs";

const ITEMS_PER_PAGE = 9;

interface UseJobsReturn {
  /** Filtered and paginated jobs for the current page */
  jobs: Job[];
  /** All filtered jobs (before pagination) */
  allFilteredJobs: Job[];
  /** Current filter state */
  filters: Filters;
  /** Pagination metadata */
  pagination: PaginationState;
  /** Current view mode (grid or list) */
  viewMode: ViewMode;
  /** Total number of jobs matching the current filters */
  totalResults: number;
  /** Whether any filters are active */
  hasActiveFilters: boolean;
  /** Update the search query */
  setSearch: (search: string) => void;
  /** Update the location filter */
  setLocation: (location: string) => void;
  /** Toggle a job type in the filter */
  toggleType: (type: JobType) => void;
  /** Toggle an experience level in the filter */
  toggleExperience: (exp: ExperienceLevel) => void;
  /** Toggle a work mode in the filter */
  toggleWorkMode: (mode: WorkMode) => void;
  /** Set the salary range */
  setSalaryRange: (min: number, max: number) => void;
  /** Reset all filters to defaults */
  resetFilters: () => void;
  /** Go to a specific page */
  goToPage: (page: number) => void;
  /** Toggle between grid and list view */
  setViewMode: (mode: ViewMode) => void;
}

export function useJobs(): UseJobsReturn {
  const allJobs = useMemo(() => getAllJobs(), []);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  const allFilteredJobs = useMemo(() => filterJobs(allJobs, filters), [allJobs, filters]);

  const totalResults = allFilteredJobs.length;
  const totalPages = Math.max(1, Math.ceil(totalResults / ITEMS_PER_PAGE));

  const jobs = useMemo(
    () => paginate(allFilteredJobs, currentPage, ITEMS_PER_PAGE),
    [allFilteredJobs, currentPage]
  );

  const pagination: PaginationState = {
    currentPage,
    totalPages,
    totalItems: totalResults,
    itemsPerPage: ITEMS_PER_PAGE,
  };

  const hasActiveFilters = useMemo(() => {
    return (
      filters.search !== "" ||
      filters.location !== "" ||
      filters.types.length > 0 ||
      filters.experiences.length > 0 ||
      filters.workModes.length > 0 ||
      filters.salaryMin > 0 ||
      filters.salaryMax < 300000
    );
  }, [filters]);

  const resetPage = useCallback(() => setCurrentPage(1), []);

  const setSearch = useCallback(
    (search: string) => {
      setFilters((prev) => ({ ...prev, search }));
      resetPage();
    },
    [resetPage]
  );

  const setLocation = useCallback(
    (location: string) => {
      setFilters((prev) => ({ ...prev, location }));
      resetPage();
    },
    [resetPage]
  );

  const toggleType = useCallback(
    (type: JobType) => {
      setFilters((prev) => ({
        ...prev,
        types: prev.types.includes(type)
          ? prev.types.filter((t) => t !== type)
          : [...prev.types, type],
      }));
      resetPage();
    },
    [resetPage]
  );

  const toggleExperience = useCallback(
    (exp: ExperienceLevel) => {
      setFilters((prev) => ({
        ...prev,
        experiences: prev.experiences.includes(exp)
          ? prev.experiences.filter((e) => e !== exp)
          : [...prev.experiences, exp],
      }));
      resetPage();
    },
    [resetPage]
  );

  const toggleWorkMode = useCallback(
    (mode: WorkMode) => {
      setFilters((prev) => ({
        ...prev,
        workModes: prev.workModes.includes(mode)
          ? prev.workModes.filter((m) => m !== mode)
          : [...prev.workModes, mode],
      }));
      resetPage();
    },
    [resetPage]
  );

  const setSalaryRange = useCallback(
    (min: number, max: number) => {
      setFilters((prev) => ({ ...prev, salaryMin: min, salaryMax: max }));
      resetPage();
    },
    [resetPage]
  );

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    resetPage();
  }, [resetPage]);

  const goToPage = useCallback(
    (page: number) => {
      const safePage = Math.max(1, Math.min(page, totalPages));
      setCurrentPage(safePage);
    },
    [totalPages]
  );

  return {
    jobs,
    allFilteredJobs,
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
  };
}
