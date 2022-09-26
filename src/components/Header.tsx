"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 text-white font-bold text-lg transition-transform group-hover:scale-105">
              J
            </div>
            <span className="text-xl font-bold text-gray-900">
              Job<span className="text-primary-600">Hunt</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="/"
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
            >
              Home
            </Link>
            <Link
              href="/jobs"
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
            >
              Browse Jobs
            </Link>
            <Link
              href="#"
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
            >
              Companies
            </Link>
            <Link
              href="#"
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
            >
              Resources
            </Link>
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="#" className="btn-ghost text-sm">
              Sign In
            </Link>
            <Link href="#" className="btn-primary text-sm">
              <svg
                className="mr-1.5 h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              Post a Job
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden rounded-lg p-2 text-gray-600 hover:bg-gray-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4 animate-fade-in">
            <nav className="flex flex-col gap-1">
              <Link href="/" className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100">
                Home
              </Link>
              <Link href="/jobs" className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100">
                Browse Jobs
              </Link>
              <Link href="#" className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100">
                Companies
              </Link>
              <Link href="#" className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100">
                Resources
              </Link>
            </nav>
            <div className="mt-4 flex flex-col gap-2 border-t border-gray-200 pt-4">
              <Link href="#" className="btn-secondary w-full justify-center text-sm">
                Sign In
              </Link>
              <Link href="#" className="btn-primary w-full justify-center text-sm">
                Post a Job
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
