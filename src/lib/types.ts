export type JobType = "Full-time" | "Part-time" | "Contract" | "Freelance" | "Internship";

export type ExperienceLevel = "Entry" | "Mid" | "Senior" | "Lead" | "Executive";

export type WorkMode = "Remote" | "On-site" | "Hybrid";

export interface Company {
  id: string;
  name: string;
  logo: string;
  description: string;
  website: string;
  industry: string;
  size: string;
  founded: number;
  location: string;
}

export interface Job {
  id: string;
  title: string;
  company: Company;
  location: string;
  salary: {
    min: number;
    max: number;
    currency: string;
  };
  type: JobType;
  experience: ExperienceLevel;
  workMode: WorkMode;
  description: string;
  requirements: string[];
  benefits: string[];
  tags: string[];
  postedAt: string; // ISO date string
  applicationUrl: string;
  featured: boolean;
}

export interface Filters {
  search: string;
  location: string;
  types: JobType[];
  experiences: ExperienceLevel[];
  workModes: WorkMode[];
  salaryMin: number;
  salaryMax: number;
}

export interface PaginationState {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

export type ViewMode = "grid" | "list";

export const DEFAULT_FILTERS: Filters = {
  search: "",
  location: "",
  types: [],
  experiences: [],
  workModes: [],
  salaryMin: 0,
  salaryMax: 300000,
};

export const JOB_TYPES: JobType[] = ["Full-time", "Part-time", "Contract", "Freelance", "Internship"];

export const EXPERIENCE_LEVELS: ExperienceLevel[] = ["Entry", "Mid", "Senior", "Lead", "Executive"];

export const WORK_MODES: WorkMode[] = ["Remote", "On-site", "Hybrid"];

export const LOCATIONS = [
  "San Francisco, CA",
  "New York, NY",
  "Austin, TX",
  "Seattle, WA",
  "Los Angeles, CA",
  "Chicago, IL",
  "Boston, MA",
  "Denver, CO",
  "Miami, FL",
  "Portland, OR",
  "Remote",
];
