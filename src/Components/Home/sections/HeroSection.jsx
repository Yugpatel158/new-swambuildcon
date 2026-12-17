import React, { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiPlay,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiArrowDown,
} from "react-icons/fi";

const HERO_SLIDES = [
  {
    id: 0,
    num: "01",
    name: "Signet",
    location: "New Ranip, Ahmedabad",
    config: "3 & 4 BHK Residences",
    eyebrow: "SIGNATURE RESIDENCES • NEW RANIP",
    titleBefore: "Crafting Spaces of",
    titleGold: "Timeless Distinction.",
    description:
      "Expansive 3 & 4 BHK residences defined by sculptural balconies, natural cross-ventilation, and 20+ lifestyle amenities.",
    image: "/Images/projectsImages/HomeCarousal3.jpeg",
    slug: "signet",
  },
  {
    id: 1,
    num: "02",
    name: "Swam Symphony",
    location: "Ahmedabad North",
    config: "Contemporary Family Homes",
    eyebrow: "ONGOING LANDMARK • AHMEDABAD NORTH",
    titleBefore: "Harmonizing Light,",
    titleGold: "Space & Calm.",
    description:
      "A calm residential sanctuary featuring private garden terraces, generous daylight, and seamless indoor-outdoor flow.",
    image: "/Images/swam symphony/Swam symphony  Dhruvin sir _page-0003.jpg",
    slug: "swam-symphony",
  },
  {
    id: 2,
    num: "03",
    name: "Shypram Heights",
    location: "Ahmedabad",
    config: "High-Rise Living",
    eyebrow: "ARCHITECTURAL PRESENCE • AHMEDABAD",
    titleBefore: "Elevated Horizons,",
    titleGold: "Built To Endure.",
    description:
      "Double-height lounges, skyline-facing terrace decks, and uncompromising structural engineering for discerning families.",
    image: "/Images/swam Hights/Shypram HightsDHRUVIN SIR _page-0003.jpg",
    slug: "shypram-hights",
  },
];

const SLIDE_DURATION = 6000;

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);
  const swiperRef = useRef(null);

  const current = HERO_SLIDES[activeIndex] || HERO_SLIDES[0];

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-navy-950 text-white">
      {/* Full-Bleed Clear Architectural Backdrop */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          autoplay={{ delay: SLIDE_DURATION, disableOnInteraction: false }}
          loop={true}
          speed={1200}
          onSwiper={(s) => (swiperRef.current = s)}
          onSlideChange={(s) => setActiveIndex(s.realIndex)}
          className="w-full h-full"
        >
          {HERO_SLIDES.map((slide, idx) => (
            <SwiperSlide key={slide.id} className="w-full h-full relative overflow-hidden">
              <div
                className={`w-full h-full bg-cover bg-center transform-gpu ${
                  activeIndex === idx ? "animate-kenburns" : "scale-100"
                }`}
                style={{ backgroundImage: `url('${slide.image}')` }}
              />
              {/* Clean directional gradient only where text sits; architecture stays crisp & bright */}
              <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/45 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/15 to-navy-950/55" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Main Editorial Copy */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-32 sm:pt-40 flex-grow flex items-center">
        <div className="max-w-3xl py-8">
          <span className="inline-block text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-gold-400 mb-5">
            {current.eyebrow}
          </span>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-medium tracking-tight text-white leading-[1.04] mb-6">
            {current.titleBefore} <br />
            <span className="italic text-gold-400">{current.titleGold}</span>
          </h1>

          <p className="text-base sm:text-lg text-white/85 font-light leading-relaxed mb-10 max-w-xl">
            {current.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <Link
              to={`/projects/${current.slug}`}
              className="inline-flex items-center gap-3 px-7 py-4 text-xs uppercase tracking-[0.18em] font-semibold rounded-sm bg-gold-400 hover:bg-gold-300 text-navy-950 transition-colors group"
            >
              <span>Explore {current.name}</span>
              <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="inline-flex items-center gap-3 px-6 py-4 text-xs uppercase tracking-[0.18em] font-medium rounded-sm bg-navy-950/60 hover:bg-navy-950/85 text-white border border-white/25 hover:border-gold-400 backdrop-blur-md transition-colors group"
            >
              <FiPlay className="w-3.5 h-3.5 text-gold-400" />
              <span>Watch Aerial Film</span>
            </button>
          </div>
        </div>
      </div>

      {/* Minimal Bottom Architectural Index Bar */}
      <div className="relative z-10 border-t border-white/15 bg-navy-950/75 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Slide Selector */}
          <div className="flex items-center gap-6 sm:gap-10 overflow-x-auto pb-1 md:pb-0">
            {HERO_SLIDES.map((slide, idx) => {
              const active = activeIndex === idx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => swiperRef.current?.slideToLoop(idx)}
                  className="text-left group shrink-0 focus:outline-none"
                >
                  <div className="flex items-baseline gap-2">
                    <span
                      className={`text-[11px] font-mono ${
                        active ? "text-gold-400" : "text-white/40 group-hover:text-white/70"
                      }`}
                    >
                      {slide.num}
                    </span>
                    <span
                      className={`text-sm font-medium transition-colors ${
                        active ? "text-white" : "text-white/60 group-hover:text-white"
                      }`}
                    >
                      {slide.name}
                    </span>
                  </div>
                  <div className="text-[11px] text-white/45 hidden sm:block mt-0.5">
                    {slide.config}
                  </div>
                  <div className="w-full h-[2px] bg-white/10 mt-2 overflow-hidden">
                    {active && (
                      <div
                        key={`hero-bar-${activeIndex}`}
                        style={{ animationDuration: `${SLIDE_DURATION}ms` }}
                        className="h-full w-full bg-gold-400 animate-splash-bar"
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Controls & Scroll Link */}
          <div className="flex items-center justify-between md:justify-end gap-5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                className="w-9 h-9 rounded-full border border-white/20 hover:border-gold-400 text-white/80 hover:text-gold-400 flex items-center justify-center transition-colors"
                aria-label="Previous project"
              >
                <FiChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                className="w-9 h-9 rounded-full border border-white/20 hover:border-gold-400 text-white/80 hover:text-gold-400 flex items-center justify-center transition-colors"
                aria-label="Next project"
              >
                <FiChevronRight className="w-4 h-4" />
              </button>
            </div>

            <a
              href="#home-reveal-showcase"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-gold-300 hover:text-white transition-colors"
            >
              <span>Scroll</span>
              <FiArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </a>
          </div>
        </div>
      </div>

      {/* Aerial Film Modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          onClick={() => setVideoOpen(false)}
        >
          <button
            type="button"
            onClick={() => setVideoOpen(false)}
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 text-white hover:bg-gold-400 hover:text-navy-950 flex items-center justify-center transition-colors z-50"
            aria-label="Close video player"
          >
            <FiX className="w-5 h-5" />
          </button>
          <div
            className="relative max-w-5xl w-full rounded-lg overflow-hidden border border-white/15 shadow-2xl bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <video className="w-full aspect-video object-cover" autoPlay controls playsInline>
              <source src="/Images/DroneVideo/SIGNETDroneVideo.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      )}
    </section>
  );
};

export default HeroSection;
