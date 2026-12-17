import React from "react";
import { Link } from "react-router-dom";
import ImageReveal from "../../Common/ImageReveal/ImageReveal";
import ScrollReveal from "../../Common/ScrollReveal/ScrollReveal";
import { newsData } from "../../OtherRoutes/News/newsData";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";

const LEADERS = [
  {
    id: "01",
    name: "Dinesh Patel",
    role: "Director",
    bio: "Guiding SWAM Buildcon’s structural discipline, land acquisition, and community-first ethos for over two decades.",
    image: "/image.jpeg",
  },
  {
    id: "02",
    name: "Dhruvin Patel",
    role: "Managing Director",
    bio: "Spearheading architectural innovation, contemporary spatial design, and modern customer-centric delivery.",
    image: "/Image2.jpg",
  },
];

const LeadershipAndPressSection = () => {
  const latestNews = newsData.slice(0, 3);

  return (
    <section className="bg-white text-navy-950 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Leadership Portraits on Clean White */}
        <div>
          <ScrollReveal variant="fade-up" className="max-w-2xl mb-14">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold-600 block mb-3">
              LEADERSHIP
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-navy-950">
              The Minds Behind <span className="italic text-gold-600">The Vision</span>
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl">
            {LEADERS.map((leader, idx) => (
              <ScrollReveal key={leader.id} variant="fade-up" delay={idx * 100}>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pb-8 border-b border-slate-200 md:border-b-0">
                  <div className="w-36 h-44 rounded-lg overflow-hidden shrink-0 bg-slate-100 shadow-md">
                    <ImageReveal
                      src={leader.image}
                      alt={leader.name}
                      direction="up"
                      className="w-full h-full"
                    />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-gold-600 block mb-1">
                      {leader.role}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-navy-950 mb-2">
                      {leader.name}
                    </h3>
                    <p className="text-sm text-slate-600 font-light leading-relaxed">
                      {leader.bio}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Channel Partner Callout Band */}
        <ScrollReveal variant="fade-up">
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold-600 block mb-2">
                150+ ACTIVE PARTNERS
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-medium text-navy-950">
                Channel Partner Alliance
              </h3>
              <p className="text-sm sm:text-base text-slate-600 font-light mt-2">
                Collaborate with SWAM Buildcon for live project inventory, digital marketing
                collateral, and transparent brokerage milestones.
              </p>
            </div>

            <Link
              to="/partner"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-sm bg-navy-950 hover:bg-navy-850 text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors shrink-0 group"
            >
              <span>Become A Partner</span>
              <FiArrowRight className="w-4 h-4 text-gold-400 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Journal & News */}
        <div>
          <div className="flex items-end justify-between gap-4 pb-6 mb-10 border-b border-slate-200">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold-600 block mb-2">
                JOURNAL &amp; PRESS
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-medium text-navy-950">
                Latest Updates
              </h3>
            </div>
            <Link
              to="/news"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-semibold text-navy-950 hover:text-gold-600 transition-colors"
            >
              <span>View All</span>
              <FiArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestNews.map((post, idx) => (
              <ScrollReveal key={post.slug} variant="fade-up" delay={idx * 90}>
                <Link to={`/news/${post.slug}`} className="group block">
                  <div className="h-56 rounded-lg overflow-hidden bg-slate-100 mb-4">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-gold-600 block mb-1.5">
                    {post.category}
                  </span>
                  <h4 className="font-display text-xl sm:text-2xl font-medium text-navy-950 group-hover:text-gold-600 transition-colors line-clamp-2 mb-2">
                    {post.title}
                  </h4>
                  <p className="text-sm text-slate-600 font-light line-clamp-2">{post.excerpt}</p>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadershipAndPressSection;
