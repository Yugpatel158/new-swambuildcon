import React from "react";
import { Link } from "react-router-dom";
import ImageReveal from "../../Common/ImageReveal/ImageReveal";
import AnimatedCounter from "../../Common/AnimatedCounter/AnimatedCounter";
import ScrollReveal from "../../Common/ScrollReveal/ScrollReveal";
import {
  FiArrowRight,
  FiShield,
  FiSun,
  FiAward,
  FiHome,
  FiZap,
  FiFeather,
} from "react-icons/fi";

const STANDARDS = [
  {
    icon: FiSun,
    title: "Landscaped Podiums",
    desc: "Shaded outdoor walkways and green courtyards planned for calm family evenings.",
  },
  {
    icon: FiHome,
    title: "Double-Height Foyers",
    desc: "Grand arrival lounges finished in natural stone, warm lighting, and concierge seating.",
  },
  {
    icon: FiAward,
    title: "Wellness & Clubhouse",
    desc: "Curated indoor fitness, terrace lounge, and community celebration spaces.",
  },
  {
    icon: FiShield,
    title: "3-Tier Smart Security",
    desc: "CCTV perimeter coverage, controlled gate entry, and tower intercom systems.",
  },
  {
    icon: FiZap,
    title: "EV-Ready Parking",
    desc: "Charging-ready basement bays with generous vehicular turning geometry.",
  },
  {
    icon: FiFeather,
    title: "Sustainable RCC Design",
    desc: "Seismic-compliant structural engineering, rainwater harvesting, and solar common power.",
  },
];

const LegacyAndAmenitiesSection = () => {
  return (
    <section className="bg-navy-950 text-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Metrics Strip */}
        <ScrollReveal variant="fade-up">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-10 border-y border-white/15">
            <div>
              <div className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-gold-400">
                <AnimatedCounter target="25" suffix="+" />
              </div>
              <div className="text-xs uppercase tracking-[0.2em] text-slate-300 mt-2">
                Years Of Trust
              </div>
            </div>
            <div>
              <div className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-white">
                <AnimatedCounter target="1000" suffix="+" />
              </div>
              <div className="text-xs uppercase tracking-[0.2em] text-slate-300 mt-2">
                Happy Families
              </div>
            </div>
            <div>
              <div className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-gold-400">
                <AnimatedCounter target="16" suffix="+" />
              </div>
              <div className="text-xs uppercase tracking-[0.2em] text-slate-300 mt-2">
                Landmark Projects
              </div>
            </div>
            <div>
              <div className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-white">
                <AnimatedCounter target="100" suffix="%" />
              </div>
              <div className="text-xs uppercase tracking-[0.2em] text-slate-300 mt-2">
                RERA &amp; Clear Title
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Craftsmanship Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="h-[320px] sm:h-[400px] rounded-lg overflow-hidden">
              <ImageReveal
                src="/Img/Shypram HightsDHRUVIN SIR_page-0010.jpg"
                alt="SWAM Interior Design"
                direction="up"
                className="w-full h-full"
              />
            </div>
            <div className="h-[320px] sm:h-[400px] rounded-lg overflow-hidden mt-8">
              <ImageReveal
                src="/Images/AboutHomeImage.jpeg"
                alt="SWAM Architectural Quality"
                direction="left"
                delay={140}
                className="w-full h-full"
              />
            </div>
          </div>

          <ScrollReveal variant="fade-left" className="lg:col-span-6 lg:pl-6">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold-400 block mb-3">
              CRAFTSMANSHIP &amp; AMENITIES
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-white leading-tight mb-6">
              Engineered for <span className="italic text-gold-400">Generational</span> Comfort
            </h2>
            <p className="text-slate-300 font-light text-base sm:text-lg leading-relaxed mb-10">
              Every SWAM development pairs verified material procurement with thoughtful amenities
              that elevate daily life without sacrificing structural simplicity.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7 mb-10">
              {STANDARDS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="border-t border-white/15 pt-4">
                    <div className="flex items-center gap-2.5 text-gold-400 mb-1.5">
                      <Icon className="w-4 h-4 shrink-0" />
                      <h3 className="text-sm font-semibold text-white tracking-wide">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-400 font-light leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] font-semibold text-gold-400 hover:text-gold-300 transition-colors group"
            >
              <span>Explore Our Heritage</span>
              <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default LegacyAndAmenitiesSection;
