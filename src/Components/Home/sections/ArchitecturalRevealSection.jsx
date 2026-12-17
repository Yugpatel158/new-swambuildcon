import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import ScrollReveal from "../../Common/ScrollReveal/ScrollReveal";
import { FiArrowRight } from "react-icons/fi";

const ArchitecturalRevealSection = () => {
  const stageRef = useRef(null);
  const clipRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    let rafId = null;

    const updateScrollFrame = () => {
      const stage = stageRef.current;
      const clip = clipRef.current;
      const img = imgRef.current;

      if (stage && clip && img) {
        const rect = stage.getBoundingClientRect();
        const vh = window.innerHeight || 800;

        const start = vh * 0.92;
        const end = vh * 0.22;
        const raw = (start - rect.top) / (start - end);
        const progress = Math.max(0, Math.min(1, raw));

        const vInset = (1 - progress) * 18;
        const hInset = (1 - progress) * 14;
        const scale = 1.15 - progress * 0.15;

        clip.style.clipPath = `inset(${vInset.toFixed(2)}% ${hInset.toFixed(2)}% ${vInset.toFixed(2)}% ${hInset.toFixed(2)}% round 8px)`;
        img.style.transform = `scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;
      }
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollFrame);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateScrollFrame();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="home-reveal-showcase"
      className="bg-white text-navy-950 py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Crisp Editorial Intro on White */}
        <ScrollReveal
          variant="fade-up"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14 sm:mb-20"
        >
          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold-600 block mb-3">
              THE SWAM PHILOSOPHY
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-navy-950 leading-[1.08]">
              Architecture grounded in{" "}
              <span className="italic text-gold-600">proportion, light,</span> and lasting trust.
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <p className="text-slate-600 text-base sm:text-lg font-light leading-relaxed">
              For over two decades across Ahmedabad, SWAM Buildcon has shaped neighborhoods with
              structurally disciplined homes designed for multigenerational living.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-navy-950 hover:text-gold-600 border-b border-navy-950/30 hover:border-gold-600 pb-1 transition-colors group"
            >
              <span>Read Our Story</span>
              <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Scroll-Scrubbed Architectural Image Reveal */}
        <div ref={stageRef}>
          <div
            ref={clipRef}
            className="relative h-[320px] sm:h-[460px] lg:h-[580px] w-full overflow-hidden bg-navy-950 shadow-2xl transform-gpu"
            style={{
              clipPath: "inset(18% 14% 18% 14% round 8px)",
              willChange: "clip-path",
            }}
          >
            <img
              ref={imgRef}
              src="/Images/SignetHeroImage.jpeg"
              alt="SWAM Buildcon Signature Glass Pavilion"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transform-gpu"
              style={{
                transform: "scale3d(1.15, 1.15, 1)",
                willChange: "transform",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
              <div>
                <span className="text-[11px] uppercase tracking-[0.22em] text-gold-400 font-semibold block mb-1">
                  DESIGN PRECISION
                </span>
                <p className="font-display text-2xl sm:text-3xl font-medium">
                  Minimalist Form. Enduring Strength.
                </p>
              </div>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-gold-400 hover:bg-gold-300 text-navy-950 text-xs font-semibold uppercase tracking-[0.16em] transition-colors self-start sm:self-auto"
              >
                <span>View Gallery</span>
                <FiArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArchitecturalRevealSection;
