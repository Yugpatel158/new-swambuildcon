import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { projectsData } from "./projectsData";
import FloorPlans from "../Signet/FloorPlans/FloorPlans";
import VideoContainer from "../Signet/VideoContainer/VideoContainer";
import ImageReveal from "../../Common/ImageReveal/ImageReveal";
import ScrollReveal from "../../Common/ScrollReveal/ScrollReveal";
import {
  FiArrowLeft,
  FiDownload,
  FiPhoneCall,
  FiCheck,
  FiMapPin,
  FiSend,
  FiCheckCircle,
} from "react-icons/fi";

const ProjectDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = projectsData.find((p) => p.slug === slug);

  const [enquiry, setEnquiry] = useState({ name: "", phone: "", email: "", unitType: "3 BHK" });
  const [enquirySent, setEnquirySent] = useState(false);

  const handleQuickEnquiry = (e) => {
    e.preventDefault();
    setEnquirySent(true);
    setTimeout(() => {
      setEnquirySent(false);
      setEnquiry({ name: "", phone: "", email: "", unitType: "3 BHK" });
    }, 5000);
  };

  if (!project) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4 bg-white text-navy-950 px-4 text-center pt-28">
        <h2 className="font-display text-4xl font-medium">Project Not Found</h2>
        <Link
          to="/projects"
          className="px-6 py-3 rounded-sm bg-navy-950 text-white font-semibold text-xs uppercase tracking-[0.16em]"
        >
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white text-navy-950 min-h-screen">
      {/* Dark Navy Project Hero */}
      <section className="relative min-h-[55vh] sm:min-h-[62vh] flex items-end pt-32 pb-16 bg-navy-950 text-white overflow-hidden">
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center animate-kenburns"
          style={{ backgroundImage: `url(${project.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/92 via-navy-950/65 to-navy-950/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-navy-950/60" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <ScrollReveal variant="fade-up" className="max-w-3xl">
            <span className="text-xs font-semibold tracking-[0.26em] uppercase text-gold-400 block mb-3">
              {project.category}
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-medium text-white leading-tight mb-4">
              {project.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gold-300 mb-4">
              <span className="inline-flex items-center gap-1.5">
                <FiMapPin className="w-4 h-4 text-gold-400" />
                <span>{project.location}</span>
              </span>
              {project.configurations && (
                <span className="px-3 py-1 rounded-sm bg-white/10 border border-white/20 text-xs text-white">
                  {project.configurations}
                </span>
              )}
            </div>
            <p className="text-base sm:text-lg text-white/85 font-light max-w-2xl leading-relaxed">
              {project.description}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Main White Body */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="p-7 rounded-lg bg-slate-50 border border-slate-200 space-y-6">
              <div>
                <h3 className="text-xs uppercase tracking-[0.22em] font-semibold text-gold-600 mb-5 pb-3 border-b border-slate-200">
                  Project Specifications
                </h3>
                <div className="space-y-4 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500">Category</span>
                    <span className="text-navy-950 font-medium text-right">{project.category}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500">Location</span>
                    <span className="text-navy-950 font-medium text-right">{project.location}</span>
                  </div>
                  {project.configurations && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500">Configurations</span>
                      <span className="text-navy-950 font-medium text-right">
                        {project.configurations}
                      </span>
                    </div>
                  )}
                  {project.status && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500">Status</span>
                      <span className="text-gold-600 font-semibold uppercase text-xs">
                        {project.status}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {project.highlights && project.highlights.length > 0 && (
                <div className="pt-5 border-t border-slate-200">
                  <h3 className="text-xs uppercase tracking-[0.22em] font-semibold text-gold-600 mb-4">
                    Key Highlights
                  </h3>
                  <ul className="space-y-3 text-sm text-navy-900">
                    {project.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <FiCheck className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-3 pt-4 border-t border-slate-200">
                {project.brochure && (
                  <a
                    href={project.brochure}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 w-full py-3.5 px-6 rounded-sm font-semibold uppercase text-xs tracking-[0.16em] bg-navy-950 hover:bg-navy-850 text-white transition-colors"
                  >
                    <FiDownload className="w-4 h-4 text-gold-400" />
                    <span>Download Brochure PDF</span>
                  </a>
                )}
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2.5 w-full py-3.5 px-6 rounded-sm font-semibold uppercase text-xs tracking-[0.16em] border border-navy-950/25 hover:border-gold-600 text-navy-950 transition-colors"
                >
                  <FiPhoneCall className="w-4 h-4 text-gold-600" />
                  <span>Schedule Private Visit</span>
                </Link>
              </div>
            </div>

            {/* Callback Form */}
            <div className="p-7 rounded-lg bg-navy-950 text-white shadow-xl">
              <h3 className="text-xs uppercase tracking-[0.22em] font-semibold text-gold-400 mb-2">
                Instant Callback
              </h3>
              <p className="text-xs text-slate-300 mb-5">
                Request floor pricing &amp; availability for {project.title}.
              </p>

              {enquirySent ? (
                <div className="p-5 rounded-md bg-white/5 border border-gold-400/40 text-center space-y-2">
                  <FiCheckCircle className="w-7 h-7 text-gold-400 mx-auto" />
                  <div className="text-sm font-semibold">Request Received</div>
                  <p className="text-xs text-slate-300">
                    Our {project.title} advisor will reach out shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleQuickEnquiry} className="space-y-3">
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={enquiry.name}
                    onChange={(e) => setEnquiry({ ...enquiry, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-sm bg-navy-900 border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-gold-400"
                  />
                  <input
                    type="tel"
                    required
                    pattern="[0-9+\-\s]{10,15}"
                    placeholder="Phone / WhatsApp *"
                    value={enquiry.phone}
                    onChange={(e) => setEnquiry({ ...enquiry, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-sm bg-navy-900 border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-gold-400"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={enquiry.email}
                    onChange={(e) => setEnquiry({ ...enquiry, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-sm bg-navy-900 border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-gold-400"
                  />
                  <select
                    value={enquiry.unitType}
                    onChange={(e) => setEnquiry({ ...enquiry, unitType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-sm bg-navy-900 border border-white/15 text-white text-sm focus:outline-none focus:border-gold-400"
                  >
                    <option value="3 BHK">Interested in 3 BHK</option>
                    <option value="4 BHK">Interested in 4 BHK</option>
                    <option value="Penthouse / Villa">Penthouse / Villa</option>
                  </select>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-sm font-semibold uppercase text-xs tracking-[0.16em] bg-gold-400 hover:bg-gold-300 text-navy-950 transition-colors flex items-center justify-center gap-2"
                  >
                    <FiSend className="w-3.5 h-3.5" />
                    <span>Request Pricing Sheet</span>
                  </button>
                </form>
              )}
            </div>
          </aside>

          {/* Main Column */}
          <main className="lg:col-span-8 space-y-12">
            <ScrollReveal variant="fade-up">
              <div>
                <span className="text-xs uppercase tracking-[0.22em] font-semibold text-gold-600 block mb-2">
                  ARCHITECTURAL OVERVIEW
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-medium text-navy-950 mb-5">
                  About {project.title}
                </h2>
                <p className="text-slate-600 font-light text-base sm:text-lg leading-relaxed">
                  {project.overview}
                </p>
              </div>
            </ScrollReveal>

            {project.gallery && project.gallery.length > 0 && (
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-medium text-navy-950 mb-6">
                  Architecture &amp; Gallery
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {project.gallery.map((img, i) => (
                    <div
                      key={i}
                      className="h-64 rounded-lg overflow-hidden bg-slate-100 shadow-md"
                    >
                      <ImageReveal
                        src={img}
                        alt={`${project.title} render ${i + 1}`}
                        direction="up"
                        delay={(i % 2) * 100}
                        className="w-full h-full"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </main>
        </div>

        {project.hasDroneVideo && (
          <div className="mt-20 rounded-lg overflow-hidden">
            <VideoContainer />
          </div>
        )}

        {project.hasFloorPlans && (
          <div className="mt-16">
            <FloorPlans />
          </div>
        )}

        <div className="mt-14 pt-8 border-t border-slate-200">
          <button
            type="button"
            onClick={() => navigate("/projects")}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-navy-950 hover:text-gold-600 font-semibold transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </button>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
