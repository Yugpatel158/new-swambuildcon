import { Link } from "react-router-dom";
import { projectsData } from "./projectsData";
import ProjectStatusBadge from "./ProjectStatusBadge";
import CommonHeader from "../CommonHeader/CommonHeader";
import ImageReveal from "../../Common/ImageReveal/ImageReveal";
import ScrollReveal from "../../Common/ScrollReveal/ScrollReveal";
import { FiArrowRight, FiMapPin } from "react-icons/fi";

const OngoingProjectsPage = () => {
  const ongoingProjects = projectsData.filter((project) => project.status === "ongoing");

  return (
    <div className="bg-white text-navy-950 min-h-screen">
      <CommonHeader
        title="Active Developments"
        backgroundImage="/Images/swam symphony/Swam symphony  Dhruvin sir _page-0003.jpg"
        pageName="ONGOING PROJECTS"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Ongoing Projects", path: "/ongoing" },
        ]}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {ongoingProjects.map((project, index) => (
            <ScrollReveal key={project.slug} variant="fade-up" delay={index * 90}>
              <article className="group flex flex-col justify-between h-full">
                <div>
                  <div className="relative h-64 sm:h-72 rounded-lg overflow-hidden bg-slate-100 mb-5 shadow-md">
                    <div className="absolute top-3 left-3 z-20">
                      <ProjectStatusBadge status={project.status} />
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

                  <p className="text-xs uppercase tracking-wider text-slate-500 mb-2">
                    {project.configurations || project.category}
                  </p>

                  <p className="text-slate-600 font-light text-sm line-clamp-3 leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-navy-950 hover:text-gold-600 transition-colors"
                  >
                    <span>Explore Residence</span>
                    <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>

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

export default OngoingProjectsPage;
