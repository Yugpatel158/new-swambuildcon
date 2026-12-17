import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { projectsData } from "../OtherRoutes/Projects/projectsData";
import { newsData } from "../OtherRoutes/News/newsData";
import { FiMapPin } from "react-icons/fi";

const ROUTE_META = {
  "/": {
    eyebrow: "ARCHITECTURAL LUXURY • EST. 2003",
    title: "SWAM Buildcon",
    subtitle: "Creating Spaces That Tell Your Style",
  },
  "/about": {
    eyebrow: "HERITAGE & PHILOSOPHY",
    title: "About Us",
    subtitle: "Over Two Decades of Trust, Craftsmanship & Landmark Engineering",
  },
  "/projects": {
    eyebrow: "SIGNATURE PORTFOLIO",
    title: "All Projects",
    subtitle: "Residences, Villas & Completed Urban Communities",
  },
  "/ongoing": {
    eyebrow: "CURRENT DEVELOPMENTS",
    title: "Ongoing Projects",
    subtitle: "Active Sites Shaping Ahmedabad’s Modern Skyline",
  },
  "/completed": {
    eyebrow: "DELIVERED LEGACY",
    title: "Completed Projects",
    subtitle: "Thriving Communities People Call Home Since 2003",
  },
  "/partner": {
    eyebrow: "CHANNEL ALLIANCE",
    title: "Channel Partner",
    subtitle: "Partner With One of Gujarat’s Most Trusted Developers",
  },
  "/gallery": {
    eyebrow: "ARCHITECTURAL GALLERY",
    title: "Views & Media",
    subtitle: "Visualizing Spatial Elegance & Material Craft",
  },
  "/news": {
    eyebrow: "JOURNAL & PRESS",
    title: "News & Updates",
    subtitle: "Launches, Milestones & Insights From SWAM Buildcon",
  },
  "/contact": {
    eyebrow: "PRIVATE ADVISORY",
    title: "Contact Us",
    subtitle: "Schedule a Private Walkthrough or Consultation",
  },
};

function getSplashMeta(pathname) {
  if (pathname === "/signet") {
    const signet = projectsData.find((p) => p.slug === "signet");
    return {
      eyebrow: "PROJECT SHOWCASE • ONGOING",
      title: signet?.title || "Signet",
      subtitle: signet?.configurations || "3 & 4 BHK Luxury Residences",
      location: signet?.location || "New Ranip, Ahmedabad",
      status: signet?.status || "ongoing",
      isProject: true,
    };
  }

  if (pathname.startsWith("/projects/")) {
    const slug = pathname.replace("/projects/", "").split("/")[0];
    const project = projectsData.find((p) => p.slug === slug);
    if (project) {
      return {
        eyebrow: `PROJECT SHOWCASE • ${project.category.toUpperCase()}`,
        title: project.title,
        subtitle: project.configurations || project.description,
        location: project.location,
        status: project.status,
        isProject: true,
      };
    }
  }

  if (pathname.startsWith("/news/")) {
    const slug = pathname.replace("/news/", "").split("/")[0];
    const article = newsData.find((n) => n.slug === slug);
    if (article) {
      return {
        eyebrow: `JOURNAL • ${article.category.toUpperCase()}`,
        title: article.title,
        subtitle: `${article.date} • ${article.readTime || "Article"}`,
        isProject: false,
      };
    }
  }

  return (
    ROUTE_META[pathname] || {
      eyebrow: "SWAM BUILDCON",
      title: "Timeless Living",
      subtitle: "Architectural Excellence Across Ahmedabad",
    }
  );
}

const Loader = () => {
  const { pathname } = useLocation();
  const [completedPath, setCompletedPath] = useState(null);
  const [fadingForPath, setFadingForPath] = useState(null);

  const visible = completedPath !== pathname;
  const fadingOut = fadingForPath === pathname;
  const isInitialLoad = completedPath === null;
  const durationMs = isInitialLoad ? 800 : 520;

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const fadeTimer = setTimeout(() => {
      setFadingForPath(pathname);
    }, durationMs);

    const hideTimer = setTimeout(() => {
      setCompletedPath(pathname);
    }, durationMs + 280);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [pathname, durationMs]);

  if (!visible) return null;

  const meta = getSplashMeta(pathname);

  return (
    <div
      key={pathname}
      aria-live="polite"
      aria-label={`Loading ${meta.title}`}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-navy-950 px-6 text-center select-none transform-gpu transition-opacity duration-300 ease-out ${
        fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative z-10 flex flex-col items-center max-w-lg w-full">
        <div className="mb-8">
          <img
            src="/swambuildcon-logo.png"
            alt="SWAM Buildcon"
            width="708"
            height="178"
            className="h-12 sm:h-14 w-auto object-contain"
          />
        </div>

        <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.28em] uppercase text-gold-400 mb-3">
          {meta.eyebrow}
        </span>

        <h2 className="font-display text-3xl sm:text-5xl font-medium text-white tracking-tight leading-tight mb-2">
          {meta.title}
        </h2>

        <p className="text-xs sm:text-sm text-slate-300 font-light max-w-md leading-relaxed line-clamp-2">
          {meta.subtitle}
        </p>

        {meta.isProject && meta.location && (
          <div className="mt-4 inline-flex items-center gap-2 text-xs text-gold-300 border border-white/15 px-3.5 py-1.5 rounded-full">
            <FiMapPin className="w-3.5 h-3.5 text-gold-400 shrink-0" />
            <span>{meta.location}</span>
            {meta.status && (
              <>
                <span className="text-white/30">•</span>
                <span className="uppercase tracking-wider text-[10px] font-semibold text-white">
                  {meta.status}
                </span>
              </>
            )}
          </div>
        )}

        <div className="mt-8 w-48 sm:w-56 h-[2px] bg-white/10 overflow-hidden">
          <div
            style={{ animationDuration: `${durationMs}ms` }}
            className="h-full w-full bg-gold-400 animate-splash-bar"
          />
        </div>
      </div>
    </div>
  );
};

export default Loader;
