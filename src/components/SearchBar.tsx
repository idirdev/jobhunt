"use client";

import { useState, useCallback } from "react";
import { LOCATIONS } from "@/lib/types";

interface SearchBarProps {
  onSearch: (query: string) => void;
  onLocationChange: (location: string) => void;
  initialQuery?: string;
  initialLocation?: string;
  variant?: "hero" | "compact";
}

export default function SearchBar({
  onSearch,
  onLocationChange,
  initialQuery = "",
  initialLocation = "",
  variant = "compact",
}: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);
  const [location, setLocation] = useState(initialLocation);
  const [showLocations, setShowLocations] = useState(false);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      onSearch(query);
      onLocationChange(location);
    },
    [query, location, onSearch, onLocationChange]
  );

  const handleLocationSelect = useCallback(
    (loc: string) => {
      setLocation(loc);
      onLocationChange(loc);
      setShowLocations(false);
    },
    [onLocationChange]
  );

  const handleQueryChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setQuery(value);
      onSearch(value);
    },
    [onSearch]
  );

  const isHero = variant === "hero";

  return (
    <form onSubmit={handleSubmit} className={isHero ? "w-full" : ""}>
      <div
        className={`flex flex-col gap-3 sm:flex-row ${
          isHero
            ? "rounded-2xl border border-gray-200 bg-white p-2 shadow-xl shadow-gray-200/50"
            : "rounded-xl border border-gray-200 bg-white p-1.5 shadow-sm"
        }`}
      >
        {/* Search Input */}
        <div className="relative flex-1">
          <svg
            className={`absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 ${
              isHero ? "h-5 w-5" : "h-4 w-4"
            }`}
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
          <input
            type="text"
            value={query}
            onChange={handleQueryChange}
            placeholder="Job title, company, or keyword..."
            className={`w-full border-0 bg-transparent focus:outline-none focus:ring-0 text-gray-900 placeholder-gray-400 ${
              isHero ? "py-3.5 pl-11 pr-4 text-base" : "py-2.5 pl-10 pr-4 text-sm"
            }`}
          />
        </div>

        {/* Divider */}
        <div className="hidden sm:block w-px bg-gray-200 self-stretch my-2" />

        {/* Location Dropdown */}
        <div className="relative">
          <svg
            className={`absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 ${
              isHero ? "h-5 w-5" : "h-4 w-4"
            }`}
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
          <input
            type="text"
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              setShowLocations(true);
            }}
            onFocus={() => setShowLocations(true)}
            onBlur={() => setTimeout(() => setShowLocations(false), 200)}
            placeholder="City or Remote"
            className={`w-full sm:w-48 border-0 bg-transparent focus:outline-none focus:ring-0 text-gray-900 placeholder-gray-400 ${
              isHero ? "py-3.5 pl-11 pr-4 text-base" : "py-2.5 pl-10 pr-4 text-sm"
            }`}
          />

          {/* Location Dropdown */}
          {showLocations && (
            <div className="absolute left-0 top-full mt-2 z-20 w-64 rounded-xl border border-gray-200 bg-white py-2 shadow-lg">
              {LOCATIONS.filter((loc) =>
                loc.toLowerCase().includes(location.toLowerCase())
              ).map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onMouseDown={() => handleLocationSelect(loc)}
                  className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <svg
                    className="h-3.5 w-3.5 text-gray-400"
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
                  {loc}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Search Button */}
        <button
          type="submit"
          className={`btn-primary flex-shrink-0 ${
            isHero ? "px-8 py-3.5 text-base" : "px-5 py-2.5 text-sm"
          }`}
        >
          Search Jobs
        </button>
      </div>
    </form>
  );
}
