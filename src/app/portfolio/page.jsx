export const dynamic = 'force-static';
import Hero from "@/components/portfolio/Hero";
import Projects from "@/components/portfolio/Projects";

export const metadata = {
  title: "Our Work | Radoms Digital - Portfolio of Successful Projects",
  description:
    "Explore our portfolio to see how Radoms Digital has helped businesses grow through innovative web and mobile solutions. We deliver results that matter.",
  keywords:
    "Radoms Digital, about us, software development, IT services, custom apps, web solutions, digital agency",
  openGraph: {
    title: "Our Work | Radoms Digital - Portfolio of Successful Projects",
    description:
      "Explore our portfolio to see how Radoms Digital has helped businesses grow through innovative web and mobile solutions. We deliver results that matter.",
    images: [
      {
        url: "/aboutbanner.webp",
        width: 1200,
        height: 630,
        alt: "Portfolio Radoms Digital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Work | Radoms Digital - Portfolio of Successful Projects",
    description:
      "Explore our portfolio to see how Radoms Digital has helped businesses grow through innovative web and mobile solutions. We deliver results that matter.",
    images: ["/aboutbanner.webp"],
  },
};

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-gradient-to-br dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#0f172a] text-gray-900 dark:text-white transition-colors duration-500 relative">
      {/* Content */}
      <div className="relative z-10">
        <Hero />
        <Projects />
      </div>

      {/* Glowing Background Lights for Dark Mode */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        {/* Only show these in dark mode */}
        <div className="hidden dark:block">
          <div className="absolute -top-10 left-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-[150px] animate-pulse" />
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-indigo-500/20 rounded-full blur-[120px] animate-ping" />
          <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-pink-500/10 rounded-full blur-[140px]" />
        </div>

        {/* Optional subtle gradient for light mode */}
        <div className="block dark:hidden absolute inset-0 bg-gradient-to-br from-white via-gray-100 to-white opacity-50" />
      </div>
    </main>
  );
}
