import { useState } from "react";
import { Link } from "react-router-dom";
import { projectsData } from "./projectsData";
import ProjectStatusBadge from "./ProjectStatusBadge";
import CommonHeader from "../CommonHeader/CommonHeader";
import ImageReveal from "../../Common/ImageReveal/ImageReveal";
import ScrollReveal from "../../Common/ScrollReveal/ScrollReveal";
import { FiArrowRight, FiMapPin } from "react-icons/fi";

const ProjectsPage = () => {
  const [filter, setFilter] = useState("all");

  const filteredProjects =
    filter === "all" ? projectsData : projectsData.filter((p) => p.status === filter);

  return (
    <div className="bg-white text-navy-950 min-h-screen">
      <CommonHeader
        title="Signature Residences & Landmarks"
        backgroundImage="/Images/projectsImages/HomeCarousal3.jpeg"
        pageName="PORTFOLIO"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ]}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-12 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-3">
            {[
              { id: "all", label: `All (${projectsData.length})` },
              {
                id: "ongoing",
                label: `Ongoing (${projectsData.filter((p) => p.status === "ongoing").length})`,
              },
              {
                id: "completed",
                label: `Completed (${projectsData.filter((p) => p.status === "completed").length})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-5 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                  filter === tab.id
                    ? "bg-navy-950 text-white"
                    : "bg-slate-100 text-navy-900 hover:bg-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className="text-xs uppercase tracking-widest text-slate-500">
            Showing {filteredProjects.length} developments
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProjects.map((project, index) => (
            <ScrollReveal key={project.slug} variant="fade-up" delay={(index % 3) * 60}>
              <article className="group flex flex-col justify-between h-full">
                <div>
                  <div className="relative h-64 sm:h-72 rounded-lg overflow-hidden bg-slate-100 mb-5 shadow-md">
                    <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
                      <ProjectStatusBadge status={project.status} />
                      {project.completedYear && (
                        <span className="px-2.5 py-1 rounded-sm text-[10px] font-mono font-bold bg-navy-950/85 text-gold-300">
                          {project.completedYear}
                        </span>
                      )}
                    </div>
                    <ImageReveal
                      src={project.image}
                      alt={project.title}
                      direction="up"
                      className="w-full h-full"
                    />
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-semibold text-gold-600 uppercase tracking-wider mb-1.5">
                    <FiMapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{project.location}</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-navy-950 group-hover:text-gold-600 transition-colors mb-2">
                    {project.title}
                  </h3>

                  {project.description && (
                    <p className="text-slate-600 font-light text-sm line-clamp-2 leading-relaxed mb-4">
                      {project.description}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                  {project.details ? (
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-navy-950 hover:text-gold-600 transition-colors"
                    >
                      <span>View Residence</span>
                      <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  ) : (
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-slate-600 hover:text-navy-950 transition-colors"
                    >
                      <span>Enquire Similar</span>
                      <FiArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}

                  {project.brochure && (
                    <a
                      href={project.brochure}
                      download
                      className="text-xs font-medium text-gold-600 hover:underline"
                    >
                      Brochure PDF
                    </a>
                  )}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;
