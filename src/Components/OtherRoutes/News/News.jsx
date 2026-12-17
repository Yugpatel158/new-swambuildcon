import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FiCalendar, FiArrowUpRight, FiClock } from "react-icons/fi";
import { newsData } from "./newsData";
import CommonHeader from "../CommonHeader/CommonHeader";
import ScrollReveal from "../../Common/ScrollReveal/ScrollReveal";

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const NewsPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const featuredPost = useMemo(
    () => newsData.find((post) => post.featured) || newsData[0],
    []
  );

  const categories = useMemo(() => {
    const unique = new Set(newsData.map((post) => post.category));
    return ["All", ...unique];
  }, []);

  const restPosts = useMemo(() => {
    const posts = newsData.filter((post) => post.slug !== featuredPost.slug);
    if (activeCategory === "All") return posts;
    return posts.filter((post) => post.category === activeCategory);
  }, [activeCategory, featuredPost]);

  return (
    <div className="bg-white text-navy-950 min-h-screen">
      <CommonHeader
        title="Journal, Launches & Milestones"
        backgroundImage="/Images/projectsImages/HomeCarousal1.jpeg"
        pageName="NEWS & UPDATES"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "News", path: "/news" },
        ]}
      />

      {featuredPost && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24">
          <ScrollReveal variant="fade-up">
            <Link
              to={`/news/${featuredPost.slug}`}
              className="group rounded-lg bg-slate-50 border border-slate-200 hover:border-gold-500 overflow-hidden shadow-md grid grid-cols-1 lg:grid-cols-12 transition-colors"
            >
              <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-auto overflow-hidden">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-sm text-[10px] font-semibold uppercase tracking-widest bg-navy-950 text-gold-400">
                  Featured Story
                </span>
              </div>

              <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-gold-600 font-semibold uppercase tracking-wider mb-3">
                    <span className="flex items-center gap-1.5">
                      <FiCalendar className="w-3.5 h-3.5" />
                      {formatDate(featuredPost.date)}
                    </span>
                    <span>•</span>
                    <span>{featuredPost.category}</span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl font-medium text-navy-950 group-hover:text-gold-600 transition-colors mb-4 leading-snug">
                    {featuredPost.title}
                  </h2>

                  <p className="text-slate-600 font-light text-sm sm:text-base leading-relaxed line-clamp-4">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-200 mt-6 flex items-center justify-between">
                  <span className="text-xs text-slate-500 flex items-center gap-1.5">
                    <FiClock className="w-3.5 h-3.5" />
                    {featuredPost.readTime || "4 min read"}
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy-950 group-hover:text-gold-600">
                    <span>Read Article</span>
                    <FiArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          </ScrollReveal>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-10 border-b border-slate-200">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-sm text-xs font-semibold uppercase tracking-[0.16em] whitespace-nowrap transition-colors ${
                activeCategory === cat
                  ? "bg-navy-950 text-white"
                  : "bg-slate-100 text-navy-900 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {restPosts.map((post, index) => (
            <ScrollReveal key={post.slug} variant="fade-up" delay={(index % 3) * 70}>
              <Link to={`/news/${post.slug}`} className="group block h-full">
                <div className="relative h-56 rounded-lg overflow-hidden bg-slate-100 mb-4 shadow-sm">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-sm text-[10px] font-semibold uppercase tracking-wider bg-navy-950/85 text-gold-300">
                    {post.category}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-gold-600 font-medium mb-2">
                  <FiCalendar className="w-3.5 h-3.5" />
                  <span>{formatDate(post.date)}</span>
                </div>

                <h3 className="font-display text-2xl font-medium text-navy-950 group-hover:text-gold-600 transition-colors mb-2 leading-snug">
                  {post.title}
                </h3>

                <p className="text-slate-600 font-light text-sm line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
};

export default NewsPage;
