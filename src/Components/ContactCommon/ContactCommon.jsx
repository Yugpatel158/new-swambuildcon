import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import ScrollReveal from "../Common/ScrollReveal/ScrollReveal";

const ContactCommon = () => {
  return (
    <section className="bg-navy-950 text-white py-20 lg:py-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-up">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-2">
            <div className="max-w-2xl">
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold-400 block mb-3">
                PRIVATE CONSULTATION
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-white leading-tight">
                Have a residence in mind?{" "}
                <span className="italic text-gold-400">Let’s talk.</span>
              </h2>
              <p className="mt-4 text-slate-300 font-light text-base sm:text-lg">
                Connect with our property advisors to arrange a private site tour, review unit
                layouts, or explore investment opportunities.
              </p>
            </div>

            <div className="shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] rounded-sm bg-gold-400 hover:bg-gold-300 text-navy-950 transition-colors group"
              >
                <span>Schedule Site Visit</span>
                <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ContactCommon;
