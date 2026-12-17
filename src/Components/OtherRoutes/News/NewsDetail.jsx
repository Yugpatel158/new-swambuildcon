import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { newsData } from "./newsData";
import ScrollReveal from "../../Common/ScrollReveal/ScrollReveal";
import { FiArrowLeft, FiCalendar, FiClock, FiUser } from "react-icons/fi";

const NewsDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const article = newsData.find((n) => n.slug === slug);

  if (!article) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4 bg-white text-navy-950 px-4 text-center pt-28">
        <h2 className="font-display text-4xl font-medium">Article Not Found</h2>
        <Link
          to="/news"
          className="px-6 py-3 rounded-sm bg-navy-950 text-white font-semibold text-xs uppercase tracking-[0.16em]"
        >
          Back to News
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white text-navy-950 min-h-screen">
      <div className="bg-navy-950 text-white pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-gold-400 mb-4">
            {article.category}
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-medium text-white leading-tight mb-6">
            {article.title}
          </h1>
          <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-slate-300">
            <span className="inline-flex items-center gap-1.5 text-gold-300">
              <FiUser className="w-4 h-4 text-gold-400" />
              {article.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FiCalendar className="w-4 h-4 text-gold-400" />
              {new Date(article.date).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FiClock className="w-4 h-4 text-gold-400" />
              {article.readTime}
            </span>
          </div>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <ScrollReveal variant="fade-up">
          <div className="rounded-lg overflow-hidden shadow-xl mb-10 bg-slate-100">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-72 sm:h-[440px] object-cover"
            />
          </div>

          <div className="space-y-6 text-slate-700 text-base sm:text-lg font-light leading-relaxed">
            <p className="font-display text-2xl sm:text-3xl text-navy-950 leading-relaxed">
              {article.excerpt}
            </p>
            <hr className="border-slate-200" />
            {article.content.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </ScrollReveal>

        <div className="mt-14 pt-8 border-t border-slate-200">
          <button
            type="button"
            onClick={() => navigate("/news")}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-navy-950 hover:text-gold-600 font-semibold transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>Back to All News</span>
          </button>
        </div>
      </article>
    </div>
  );
};

export default NewsDetail;
