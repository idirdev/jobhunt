import { describe, it, expect } from "vitest";
import { formatSalary, timeAgo, filterJobs, paginate, slugify, clamp, getWorkModeBadgeClass, getJobTypeBadgeClass } from "./utils";
import type { Job, Filters } from "./types";

function makeJob(overrides: Partial<Job> = {}): Job {
  return {
    id: "j1",
    title: "Software Engineer",
    company: { id: "c1", name: "TechCorp", logo: "", description: "", website: "", industry: "Tech", size: "100-500", founded: 2010, location: "New York" },
    location: "New York",
    salary: { min: 100000, max: 150000, currency: "USD" },
    type: "Full-time",
    experience: "Mid",
    workMode: "Remote",
    description: "Build great software",
    requirements: ["TypeScript", "React"],
    benefits: ["Health", "401k"],
    tags: ["frontend", "typescript"],
    postedAt: new Date(Date.now() - 86400000).toISOString(),
    applicationUrl: "https://example.com/apply",
    featured: false,
    ...overrides,
  };
}

function makeFilters(overrides: Partial<Filters> = {}): Filters {
  return {
    search: "",
    location: "",
    types: [],
    experiences: [],
    workModes: [],
    salaryMin: 0,
    salaryMax: 300000,
    ...overrides,
  };
}

describe("formatSalary", () => {
  it("formats USD salary in thousands", () => {
    expect(formatSalary(120000, 180000)).toBe("$120K - $180K");
  });
  it("formats EUR salary", () => {
    const result = formatSalary(50000, 80000, "EUR");
    expect(result).toContain("50K");
    expect(result).toContain("80K");
  });
  it("handles amounts below 1000", () => {
    const result = formatSalary(800, 900);
    expect(result).toContain("800");
  });
  it("handles non-round thousands", () => {
    const result = formatSalary(125000, 175000);
    expect(result).toContain("125K");
  });
});

describe("timeAgo", () => {
  it("returns 'Just now' for very recent dates", () => {
    expect(timeAgo(new Date(Date.now() - 30000).toISOString())).toBe("Just now");
  });
  it("returns minutes for <1 hour", () => {
    const result = timeAgo(new Date(Date.now() - 10 * 60 * 1000).toISOString());
    expect(result).toContain("m ago");
  });
  it("returns hours for same-day", () => {
    const result = timeAgo(new Date(Date.now() - 5 * 3600 * 1000).toISOString());
    expect(result).toContain("h ago");
  });
  it("returns 1 day ago for yesterday", () => {
    expect(timeAgo(new Date(Date.now() - 1.2 * 86400 * 1000).toISOString())).toBe("1 day ago");
  });
  it("returns days for this week", () => {
    const result = timeAgo(new Date(Date.now() - 3 * 86400 * 1000).toISOString());
    expect(result).toContain("days ago");
  });
});

describe("filterJobs", () => {
  const jobs = [
    makeJob({ title: "Frontend Developer", tags: ["react"], workMode: "Remote", type: "Full-time", experience: "Mid" }),
    makeJob({ id: "j2", title: "Backend Engineer", tags: ["nodejs"], workMode: "On-site", type: "Contract", experience: "Senior" }),
  ];

  it("returns all jobs when no filters", () => {
    expect(filterJobs(jobs, makeFilters())).toHaveLength(2);
  });
  it("filters by search keyword", () => {
    expect(filterJobs(jobs, makeFilters({ search: "frontend" }))).toHaveLength(1);
    expect(filterJobs(jobs, makeFilters({ search: "backend" }))).toHaveLength(1);
  });
  it("filters by work mode", () => {
    expect(filterJobs(jobs, makeFilters({ workModes: ["Remote"] }))).toHaveLength(1);
  });
  it("filters by job type", () => {
    expect(filterJobs(jobs, makeFilters({ types: ["Contract"] }))).toHaveLength(1);
  });
  it("filters by experience", () => {
    expect(filterJobs(jobs, makeFilters({ experiences: ["Senior"] }))).toHaveLength(1);
  });
  it("returns empty when no match", () => {
    expect(filterJobs(jobs, makeFilters({ search: "python-django-guru" }))).toHaveLength(0);
  });
});

describe("paginate", () => {
  const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  it("returns first page", () => {
    expect(paginate(items, 1, 3)).toEqual([1, 2, 3]);
  });
  it("returns second page", () => {
    expect(paginate(items, 2, 3)).toEqual([4, 5, 6]);
  });
  it("returns partial last page", () => {
    expect(paginate(items, 4, 3)).toEqual([10]);
  });
  it("returns empty for out of range page", () => {
    expect(paginate(items, 5, 3)).toEqual([]);
  });
});

describe("slugify", () => {
  it("converts spaces to hyphens", () => {
    expect(slugify("Hello World")).toBe("hello-world");
  });
  it("removes special characters", () => {
    expect(slugify("Senior React & TypeScript Dev!")).toContain("react");
  });
  it("collapses multiple hyphens", () => {
    expect(slugify("a--b---c")).toBe("a-b-c");
  });
  it("lowercases", () => {
    expect(slugify("UPPERCASE")).toBe("uppercase");
  });
});

describe("clamp", () => {
  it("clamps value below min", () => {
    expect(clamp(-5, 0, 100)).toBe(0);
  });
  it("clamps value above max", () => {
    expect(clamp(150, 0, 100)).toBe(100);
  });
  it("returns value within range", () => {
    expect(clamp(50, 0, 100)).toBe(50);
  });
  it("handles equal min/max", () => {
    expect(clamp(5, 10, 10)).toBe(10);
  });
});

describe("getWorkModeBadgeClass", () => {
  it("Remote -> badge-green", () => {
    expect(getWorkModeBadgeClass("Remote")).toBe("badge-green");
  });
  it("Hybrid -> badge-purple", () => {
    expect(getWorkModeBadgeClass("Hybrid")).toBe("badge-purple");
  });
  it("On-site -> badge-blue", () => {
    expect(getWorkModeBadgeClass("On-site")).toBe("badge-blue");
  });
  it("unknown -> badge-blue", () => {
    expect(getWorkModeBadgeClass("Unknown")).toBe("badge-blue");
  });
});

describe("getJobTypeBadgeClass", () => {
  it("Full-time -> badge-blue", () => {
    expect(getJobTypeBadgeClass("Full-time")).toBe("badge-blue");
  });
  it("Part-time -> badge-amber", () => {
    expect(getJobTypeBadgeClass("Part-time")).toBe("badge-amber");
  });
  it("Contract -> badge-purple", () => {
    expect(getJobTypeBadgeClass("Contract")).toBe("badge-purple");
  });
  it("Internship -> badge-rose", () => {
    expect(getJobTypeBadgeClass("Internship")).toBe("badge-rose");
  });
});
