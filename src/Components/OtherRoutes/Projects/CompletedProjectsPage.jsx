import { projectsData } from "./projectsData";
import ProjectStatusBadge from "./ProjectStatusBadge";
import CommonHeader from "../CommonHeader/CommonHeader";
import ImageReveal from "../../Common/ImageReveal/ImageReveal";
import ScrollReveal from "../../Common/ScrollReveal/ScrollReveal";
import { FiMapPin } from "react-icons/fi";

const CompletedProjectsPage = () => {
  const completedProjects = projectsData.filter((project) => project.status === "completed");

  return (
    <div className="bg-white text-navy-950 min-h-screen">
      <CommonHeader
        title="Delivered Landmarks"
        backgroundImage="/Images/shree_swam.webp"
        pageName="COMPLETED PROJECTS"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Completed Projects", path: "/completed" },
        ]}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {completedProjects.map((project, index) => (
            <ScrollReveal key={project.slug} variant="fade-up" delay={(index % 3) * 60}>
              <article className="group">
                <div className="relative h-64 sm:h-72 rounded-lg overflow-hidden bg-slate-100 mb-5 shadow-md">
                  <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
                    <ProjectStatusBadge status="completed" />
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

                <h3 className="font-display text-2xl sm:text-3xl font-medium text-navy-950 mb-2">
                  {project.title}
                </h3>

                {project.description && (
                  <p className="text-slate-600 font-light text-sm line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                )}
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CompletedProjectsPage;
