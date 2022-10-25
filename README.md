# JobHunt

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

A modern, responsive job board platform built with Next.js, TypeScript, and Tailwind CSS. Browse curated tech job listings, filter by multiple criteria, and find your next career opportunity.

## Features

- **Job Listings** -- Browse 17+ curated tech job listings from real companies (Stripe, Vercel, Datadog, Figma, and more)
- **Advanced Filtering** -- Filter by job type, experience level, work mode (Remote/Hybrid/On-site), and salary range
- **Real-time Search** -- Instant search across job titles, company names, descriptions, and tags
- **Location Search** -- Filter jobs by city or search for remote positions with a dropdown of popular locations
- **Grid/List Toggle** -- Switch between grid and list view layouts for job listings
- **Pagination** -- Navigate through results with smart pagination controls
- **Job Detail Pages** -- Full job details with company info, requirements, benefits, and similar job recommendations
- **Featured Jobs** -- Highlighted positions from top companies on the landing page
- **Company Profiles** -- Company badges with logo placeholders, industry, and size information
- **Responsive Design** -- Fully responsive across mobile, tablet, and desktop with a mobile hamburger menu
- **Modern UI** -- Clean design with smooth transitions, hover effects, and consistent styling

## Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) with App Router
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 3.4](https://tailwindcss.com/)
- **Font:** Inter (Google Fonts)
- **Linting:** ESLint with Next.js config

## Project Structure

```
src/
  app/
    globals.css          # Global styles and Tailwind utilities
    layout.tsx           # Root layout with Header and Footer
    page.tsx             # Landing page (hero, featured jobs, stats, CTA)
    jobs/
      page.tsx           # Job listing page with filters and search
      [id]/
        page.tsx         # Job detail page with company info and similar jobs
  components/
    Header.tsx           # Navigation bar with logo, links, and mobile menu
    Footer.tsx           # Footer with link columns and social icons
    SearchBar.tsx        # Search input with location dropdown
    FilterSidebar.tsx    # Checkbox filters for type, experience, work mode, salary
    JobCard.tsx          # Job listing card (grid and list layouts)
    JobList.tsx          # Job grid/list with view toggle and pagination
    CompanyBadge.tsx     # Company logo placeholder and name badge
  lib/
    types.ts             # TypeScript interfaces and type definitions
    jobs.ts              # Mock data with 17 realistic job listings
    utils.ts             # Helper functions (formatSalary, timeAgo, filterJobs)
  hooks/
    useJobs.ts           # Custom hook for filtering, search, and pagination
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/idirdev/jobhunt.git
cd jobhunt

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Screenshots

| Landing Page | Job Listings | Job Detail |
|---|---|---|
| Hero with search, featured jobs, company logos, stats | Filters sidebar, grid/list toggle, pagination | Full description, requirements, benefits, similar jobs |

## License

MIT

---

## 🇫🇷 Français

Plateforme moderne d'offres d'emploi construite avec Next.js, TypeScript et Tailwind CSS. Parcourez des offres tech sélectionnées, filtrez par critères multiples et trouvez votre prochaine opportunité de carrière.

### Fonctionnalités

- **Offres d'emploi** — Plus de 17 offres tech sélectionnées (Stripe, Vercel, Datadog, Figma et plus)
- **Filtrage avancé** — Filtrez par type de poste, niveau d'expérience, mode de travail et salaire
- **Recherche en temps réel** — Recherche instantanée sur les titres, entreprises, descriptions et tags
- **Vue grille/liste** — Alternez entre les mises en page grille et liste
- **Pages de détail** — Détails complets avec exigences, avantages et offres similaires
- **Design responsive** — Entièrement responsive avec menu hamburger mobile

### Démarrage rapide

```bash
npm install
npm run dev
```
