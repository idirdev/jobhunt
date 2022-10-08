"use client";

import Link from "next/link";
import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import JobCard from "@/components/JobCard";
import { getFeaturedJobs, getUniqueCompanies, getAllJobs } from "@/lib/jobs";

const stats = [
  { label: "Active Jobs", value: "2,400+" },
  { label: "Companies Hiring", value: "580+" },
  { label: "Candidates Placed", value: "12,000+" },
  { label: "Average Salary", value: "$165K" },
];

export default function HomePage() {
  const featuredJobs = getFeaturedJobs();
  const companies = getUniqueCompanies();
  const totalJobs = getAllJobs().length;
  const [, setSearch] = useState("");
  const [, setLocation] = useState("");

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 via-white to-white">
        {/* Background Decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary-100/50 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="mx-auto max-w-3xl text-center">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-700">
              <span className="mr-2 h-1.5 w-1.5 rounded-full bg-primary-500 animate-pulse" />
              {totalJobs}+ new jobs posted this week
            </div>

            {/* Heading */}
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl text-balance">
              Find Your Next
              <span className="text-primary-600"> Dream Job</span>
              <br />
              in Tech
            </h1>

            {/* Subheading */}
            <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
              Browse curated opportunities from top companies. Whether you are a
              developer, designer, or data scientist, your next career move starts
              here.
            </p>

            {/* Search Bar */}
            <div className="mt-10 mx-auto max-w-2xl">
              <SearchBar
                onSearch={setSearch}
                onLocationChange={setLocation}
                variant="hero"
              />
            </div>

            {/* Popular Searches */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              <span className="text-sm text-gray-400">Popular:</span>
              {["React", "DevOps", "Remote", "Senior", "Full Stack"].map((term) => (
                <Link
                  key={term}
                  href={`/jobs?q=${encodeURIComponent(term)}`}
                  className="rounded-full border border-gray-200 bg-white px-3 py-1 text-sm text-gray-600 transition-all hover:border-primary-300 hover:text-primary-600 hover:shadow-sm"
                >
                  {term}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-gray-900 sm:text-4xl">{stat.value}</p>
                <p className="mt-1 text-sm font-medium text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="section-heading">Featured Jobs</h2>
              <p className="mt-2 text-gray-500">
                Hand-picked opportunities from top companies
              </p>
            </div>
            <Link
              href="/jobs"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors"
            >
              View all jobs
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} layout="grid" />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link href="/jobs" className="btn-primary">
              View All Jobs
            </Link>
          </div>
        </div>
      </section>

      {/* Trusted Companies */}
      <section className="border-t border-gray-200 bg-gray-50/50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-heading">Trusted by Leading Companies</h2>
            <p className="mt-2 text-gray-500">
              Top tech companies trust JobHunt to find their next great hire
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {companies.slice(0, 6).map((company) => (
              <div
                key={company.id}
                className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white p-6 transition-all hover:shadow-md hover:border-gray-300"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-lg font-bold text-gray-700">
                  {company.logo}
                </div>
                <p className="mt-3 text-sm font-semibold text-gray-900">{company.name}</p>
                <p className="text-xs text-gray-400 mt-0.5">{company.industry}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-primary-600 px-8 py-16 sm:px-16 sm:py-20 text-center">
            {/* Background Decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-primary-500/50 blur-3xl" />
              <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-primary-700/50 blur-3xl" />
            </div>

            <div className="relative">
              <h2 className="text-3xl font-bold text-white sm:text-4xl text-balance">
                Ready to Find Your Next Opportunity?
              </h2>
              <p className="mt-4 text-lg text-primary-100 max-w-2xl mx-auto">
                Join thousands of professionals who found their dream job through
                JobHunt. Create your profile and start applying today.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/jobs"
                  className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-3 text-sm font-semibold text-primary-600 transition-all hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600"
                >
                  Browse Jobs
                </Link>
                <Link
                  href="#"
                  className="inline-flex items-center justify-center rounded-lg border border-primary-400 px-8 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600"
                >
                  Post a Job
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
