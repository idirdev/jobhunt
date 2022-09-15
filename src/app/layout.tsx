import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "JobHunt - Find Your Dream Tech Job",
  description:
    "JobHunt is a modern job board connecting talented developers, designers, and engineers with top tech companies. Browse thousands of curated opportunities.",
  keywords: ["jobs", "tech jobs", "developer jobs", "remote jobs", "job board", "careers"],
  openGraph: {
    title: "JobHunt - Find Your Dream Tech Job",
    description:
      "Connect with top tech companies and find your next career opportunity. Browse curated job listings in engineering, design, and more.",
    type: "website",
    locale: "en_US",
    siteName: "JobHunt",
  },
  twitter: {
    card: "summary_large_image",
    title: "JobHunt - Find Your Dream Tech Job",
    description:
      "Connect with top tech companies and find your next career opportunity.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
