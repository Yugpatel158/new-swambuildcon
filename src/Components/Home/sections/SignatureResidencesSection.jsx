import React from "react";
import { Link } from "react-router-dom";
import { projectsData } from "../../OtherRoutes/Projects/projectsData";
import ImageReveal from "../../Common/ImageReveal/ImageReveal";
import ScrollReveal from "../../Common/ScrollReveal/ScrollReveal";
import { FiArrowRight, FiDownload, FiMapPin } from "react-icons/fi";

const SignatureResidencesSection = () => {
  const ongoing = projectsData.filter((p) => p.status === "ongoing");
  const completedCount = projectsData.filter((p) => p.status === "completed").length;

  return (
    <section className="bg-slate-50 text-navy-950 py-20 sm:py-28 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <ScrollReveal
          variant="fade-up"
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 mb-16 border-b border-slate-200"
        >
          <div>
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold-600 block mb-3">
              SIGNATURE PORTFOLIO
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-navy-950">
              Current <span className="italic text-gold-600">Developments</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/projects"
              className="px-5 py-2.5 rounded-sm bg-navy-950 hover:bg-navy-850 text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
            >
              All Projects ({projectsData.length})
            </Link>
            <Link
              to="/completed"
              className="px-5 py-2.5 rounded-sm border border-navy-950/20 hover:border-gold-600 text-navy-950 hover:text-gold-700 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
            >
              Completed ({completedCount})
            </Link>
          </div>
        </ScrollReveal>

        {/* Alternating Magazine-Style Showcase Rows */}
        <div className="space-y-20 lg:space-y-28">
          {ongoing.map((project, index) => {
            const isReversed = index % 2 === 1;
            return (
              <div
                key={project.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                {/* Photograph with Curtain Scroll Reveal */}
                <div className={`lg:col-span-7 ${isReversed ? "lg:order-2" : ""}`}>
                  <Link to={`/projects/${project.slug}`} className="block group">
                    <div className="relative h-[320px] sm:h-[420px] lg:h-[460px] rounded-lg overflow-hidden shadow-xl bg-navy-900">
                      <ImageReveal
                        src={project.image}
                        alt={project.title}
                        direction={isReversed ? "left" : "up"}
                        className="w-full h-full"
                      />
                    </div>
                  </Link>
                </div>

                {/* Editorial Specification Details */}
                <ScrollReveal
                  variant={isReversed ? "fade-right" : "fade-left"}
                  className={`lg:col-span-5 ${isReversed ? "lg:order-1" : ""}`}
                >
                  <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-gold-600 mb-3">
                    <span className="font-mono">0{index + 1}</span>
                    <span className="w-6 h-[1px] bg-gold-500" />
                    <span>{project.category}</span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-navy-950 mb-3">
                    {project.title}
                  </h3>

                  <div className="flex items-center gap-2 text-sm text-slate-600 mb-5">
                    <FiMapPin className="w-4 h-4 text-gold-600 shrink-0" />
                    <span>{project.location}</span>
                    {project.configurations && (
                      <>
                        <span className="text-slate-300">•</span>
                        <span className="font-medium text-navy-900">{project.configurations}</span>
                      </>
                    )}
                  </div>

                  <p className="text-slate-600 font-light text-base leading-relaxed mb-6">
                    {project.overview || project.description}
                  </p>

                  {project.highlights && (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 mb-8 pt-5 border-t border-slate-200 text-sm text-navy-900">
                      {project.highlights.map((h, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-sm bg-navy-950 hover:bg-navy-850 text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors group"
                    >
                      <span>Explore Residence</span>
                      <FiArrowRight className="w-4 h-4 text-gold-400 transition-transform group-hover:translate-x-1" />
                    </Link>

                    {project.brochure && (
                      <a
                        href={project.brochure}
                        download
                        className="inline-flex items-center gap-2 px-5 py-3.5 rounded-sm border border-slate-300 hover:border-navy-950 text-navy-950 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
                      >
                        <FiDownload className="w-4 h-4 text-gold-600" />
                        <span>Brochure</span>
                      </a>
                    )}
                  </div>
                </ScrollReveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SignatureResidencesSection;
