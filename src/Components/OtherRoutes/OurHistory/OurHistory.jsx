import React from "react";
import OurHistoryData from "./OurHisoryInfo";
import ImageReveal from "../../Common/ImageReveal/ImageReveal";
import AnimatedCounter from "../../Common/AnimatedCounter/AnimatedCounter";
import ScrollReveal from "../../Common/ScrollReveal/ScrollReveal";

const OurHistory = () => {
  return (
    <section className="py-20 lg:py-28 bg-white text-navy-950 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <ScrollReveal variant="fade-right" className="lg:sticky lg:top-28">
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-gold-600 block mb-3">
                OUR PROVEN JOURNEY
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-navy-950 leading-tight mb-5">
                Over Two Decades Of{" "}
                <span className="italic text-gold-600">Landmark Developments</span>
              </h2>
              <p className="text-slate-600 font-light text-sm sm:text-base leading-relaxed mb-8">
                From luxury bungalows to high-rise communities across Ahmedabad, our trajectory
                reflects sustained trust, engineering discipline, and architectural prestige.
              </p>

              <div className="rounded-lg overflow-hidden shadow-xl bg-navy-900 h-[340px] sm:h-[400px]">
                <ImageReveal
                  src="/Images/SignetHeroImage.jpeg"
                  alt="SWAM Architectural Legacy"
                  direction="up"
                  className="w-full h-full"
                />
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200">
            {OurHistoryData.map((item, index) => {
              const numericTarget = parseInt((item.unitSummary || "50").replace(/\D/g, ""), 10) || 50;
              return (
                <ScrollReveal key={index} variant="fade-up" delay={(index % 4) * 50}>
                  <div className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70 px-3 -mx-3 rounded-lg transition-colors">
                    <div className="flex items-start gap-5">
                      <span className="text-sm font-mono font-bold text-gold-600 pt-1 shrink-0">
                        {item.date}
                      </span>
                      <div>
                        <h3 className="font-display text-2xl font-medium text-navy-950">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{item.location}</p>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center shrink-0">
                      <div className="font-display text-2xl sm:text-3xl font-semibold text-navy-950">
                        <AnimatedCounter target={numericTarget} suffix="+" />
                      </div>
                      <span className="text-[10px] tracking-[0.2em] uppercase text-gold-600 font-semibold">
                        UNITS BUILT
                      </span>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurHistory;
