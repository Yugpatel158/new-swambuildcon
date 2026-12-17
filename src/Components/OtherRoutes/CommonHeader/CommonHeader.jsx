import React from "react";
import { Link } from "react-router-dom";
import ScrollReveal from "../../Common/ScrollReveal/ScrollReveal";

const CommonHeader = ({
  title = "Where Luxury Meets Practicality",
  backgroundImage = "/Images/projectsImages/HomeCarousal1.jpeg",
  pageName = "PROJECTS",
  breadcrumb = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
  ],
}) => {
  return (
    <section className="relative min-h-[42vh] sm:min-h-[48vh] flex items-end pt-32 sm:pt-36 pb-14 lg:pb-20 bg-navy-950 text-white overflow-hidden">
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center animate-kenburns"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/92 via-navy-950/75 to-navy-950/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/25 to-navy-950/65" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <ScrollReveal variant="fade-up" className="max-w-2xl">
            <span className="text-xs font-semibold tracking-[0.26em] uppercase text-gold-400 block mb-3">
              {pageName}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-white leading-tight">
              {title}
            </h1>
          </ScrollReveal>

          <ScrollReveal variant="fade-left" delay={100}>
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-2 text-xs sm:text-sm text-white/75 border-b border-white/20 pb-2"
            >
              {breadcrumb.map((item, index) => {
                const isLast = index === breadcrumb.length - 1;
                return (
                  <span key={index} className="inline-flex items-center gap-2">
                    {isLast ? (
                      <span className="text-gold-400 font-medium">{item.name}</span>
                    ) : (
                      <>
                        <Link to={item.path} className="hover:text-white transition-colors">
                          {item.name}
                        </Link>
                        <span className="text-white/30">/</span>
                      </>
                    )}
                  </span>
                );
              })}
            </nav>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default CommonHeader;
