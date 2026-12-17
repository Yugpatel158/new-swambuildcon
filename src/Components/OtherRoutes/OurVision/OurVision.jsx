import React from "react";
import { FiCheck } from "react-icons/fi";
import ImageReveal from "../../Common/ImageReveal/ImageReveal";
import ScrollReveal from "../../Common/ScrollReveal/ScrollReveal";

const OurVision = () => {
  return (
    <section className="py-20 lg:py-28 bg-white text-navy-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <ScrollReveal variant="fade-right" className="lg:col-span-7">
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-gold-600 block mb-3">
              OUR VISION
            </span>

            <h2 className="font-display text-4xl sm:text-5xl font-medium text-navy-950 leading-tight mb-6">
              Transforming Homes <br />
              <span className="italic text-gold-600">Into Works Of Art</span>
            </h2>

            <div className="space-y-4 text-slate-600 font-light text-base sm:text-lg leading-relaxed mb-8">
              <p>
                Our vision is to be a leading force in the real estate industry, known for our
                dedication to architectural perfection, design innovation, and the creation of
                enduring value for our clients.
              </p>
              <p>
                We aim to transform the skyline of communities and shape the future of real estate
                by developing iconic, sustainable structures that inspire and enrich the lives of
                those who inhabit them.
              </p>
            </div>

            <div className="p-6 rounded-lg bg-slate-50 border border-slate-200 max-w-lg">
              <ul className="space-y-3 text-navy-900 font-medium text-sm sm:text-base">
                <li className="flex items-center gap-3">
                  <FiCheck className="w-4 h-4 text-gold-600 shrink-0" />
                  <span>Certified professionalism &amp; engineering excellence</span>
                </li>
                <li className="flex items-center gap-3">
                  <FiCheck className="w-4 h-4 text-gold-600 shrink-0" />
                  <span>High-grade, resilient construction materials</span>
                </li>
                <li className="flex items-center gap-3">
                  <FiCheck className="w-4 h-4 text-gold-600 shrink-0" />
                  <span>100% client satisfaction, on-time possession &amp; transparency</span>
                </li>
              </ul>
            </div>
          </ScrollReveal>

          <div className="lg:col-span-5">
            <div className="rounded-lg overflow-hidden shadow-xl bg-navy-900 h-[380px] sm:h-[460px]">
              <ImageReveal
                src="/Images/OurVisionImage.jpeg"
                alt="SWAM Real Estate Vision"
                direction="up"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurVision;
