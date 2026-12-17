import React from "react";
import ImageReveal from "../../Common/ImageReveal/ImageReveal";
import ScrollReveal from "../../Common/ScrollReveal/ScrollReveal";

const OurMission = () => {
  return (
    <section className="py-20 lg:py-28 bg-slate-50 text-navy-950 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-lg overflow-hidden shadow-xl bg-navy-900 h-[380px] sm:h-[460px]">
              <ImageReveal
                src="/Images/OurMissionImage.jpeg"
                alt="SWAM Mission & Craftsmanship"
                direction="left"
                className="w-full h-full"
              />
            </div>
          </div>

          <ScrollReveal variant="fade-left" className="lg:col-span-6 order-1 lg:order-2">
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-gold-600 block mb-3">
              OUR MISSION
            </span>

            <h2 className="font-display text-4xl sm:text-5xl font-medium text-navy-950 leading-tight mb-6">
              Innovative Real Estate. <br />
              <span className="italic text-gold-600">Lasting Value.</span>
            </h2>

            <div className="space-y-4 text-slate-600 font-light text-base sm:text-lg leading-relaxed">
              <p>
                At SWAM Buildcon, our mission is to create exceptional living and commercial spaces
                that stand the test of time. We are committed to delivering high-quality, innovative,
                and sustainable real estate solutions that enhance the lives of our clients and
                communities.
              </p>
              <p>
                With a rigorous focus on integrity, craftsmanship, and customer satisfaction, we strive
                to provide unparalleled experiences for every family we serve, setting new benchmarks
                in urban residential planning.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default OurMission;
