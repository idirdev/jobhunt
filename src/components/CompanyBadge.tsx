import { Company } from "@/lib/types";

interface CompanyBadgeProps {
  company: Company;
  size?: "sm" | "md" | "lg";
  showDetails?: boolean;
}

const sizeClasses = {
  sm: { container: "h-8 w-8 text-xs", text: "text-sm" },
  md: { container: "h-10 w-10 text-sm", text: "text-base" },
  lg: { container: "h-14 w-14 text-lg", text: "text-lg" },
};

const logoColors: Record<string, string> = {
  S: "bg-indigo-100 text-indigo-700",
  V: "bg-gray-900 text-white",
  D: "bg-purple-100 text-purple-700",
  F: "bg-red-100 text-red-700",
  N: "bg-gray-100 text-gray-800",
  L: "bg-blue-100 text-blue-700",
  SH: "bg-green-100 text-green-700",
  CF: "bg-orange-100 text-orange-700",
  SB: "bg-emerald-100 text-emerald-700",
  P: "bg-sky-100 text-sky-700",
  HC: "bg-gray-800 text-white",
};

export default function CompanyBadge({
  company,
  size = "md",
  showDetails = false,
}: CompanyBadgeProps) {
  const classes = sizeClasses[size];
  const colorClass = logoColors[company.logo] || "bg-gray-100 text-gray-700";

  return (
    <div className="flex items-center gap-3">
      {/* Logo Placeholder */}
      <div
        className={`${classes.container} ${colorClass} flex items-center justify-center rounded-xl font-bold flex-shrink-0 ring-1 ring-inset ring-black/5`}
      >
        {company.logo}
      </div>

      {/* Company Info */}
      <div className="min-w-0">
        <p className={`${classes.text} font-semibold text-gray-900 truncate`}>{company.name}</p>
        {showDetails && (
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-gray-500">{company.industry}</span>
            <span className="text-gray-300">&#x2022;</span>
            <span className="text-xs text-gray-500">{company.size} employees</span>
          </div>
        )}
      </div>
    </div>
  );
}
