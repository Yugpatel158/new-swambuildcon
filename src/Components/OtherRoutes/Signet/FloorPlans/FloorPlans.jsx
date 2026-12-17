import React from "react";
import { Image } from "antd";
import { FiZoomIn } from "react-icons/fi";
import ScrollReveal from "../../../Common/ScrollReveal/ScrollReveal";

const planData = [
  { id: 1, img: "/Images/FloorPlansImage/groudFloorPlan.png", title: "Ground Floor Plan", type: "Master Plan" },
  { id: 2, img: "/Images/FloorPlansImage/FirstFloorPlan.png", title: "First Floor Plan", type: "Level 1" },
  { id: 3, img: "/Images/FloorPlansImage/TypicalFloorPlan.png", title: "Typical Floor Plan", type: "Standard Level" },
  { id: 4, img: "/Images/FloorPlansImage/3BHKFloorPlanTypeA.png", title: "3 BHK - Type A", type: "Residence" },
  { id: 5, img: "/Images/FloorPlansImage/3BHKFloorPlanTypeB.png", title: "3 BHK - Type B", type: "Residence" },
  { id: 6, img: "/Images/FloorPlansImage/3BHKFloorPlanTypeC.png", title: "3 BHK - Type C", type: "Residence" },
  { id: 7, img: "/Images/FloorPlansImage/4BHKFloorPlan.png", title: "4 BHK Luxury", type: "Premium Residence" },
  { id: 8, img: "/Images/FloorPlansImage/4BHKSectionPlan.png", title: "4 BHK Section Preview", type: "Sectional View" },
];

const FloorPlans = () => {
  return (
    <section className="py-16 bg-slate-50 text-navy-950 border-t border-slate-200 rounded-lg px-4 sm:px-8">
      <ScrollReveal variant="fade-up" className="text-center max-w-3xl mx-auto mb-12">
        <span className="text-xs font-semibold tracking-[0.25em] uppercase text-gold-600 block mb-3">
          ARCHITECTURAL LAYOUTS
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-medium text-navy-950">
          Masterfully Crafted Floor Plans
        </h2>
      </ScrollReveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Image.PreviewGroup>
          {planData.map((plan, index) => (
            <ScrollReveal key={plan.id} variant="fade-up" delay={(index % 4) * 60}>
              <div className="group rounded-lg bg-white border border-slate-200 hover:border-gold-500 p-4 shadow-sm transition-all">
                <div className="relative rounded-md overflow-hidden bg-slate-50 p-3 flex items-center justify-center min-h-[200px]">
                  <Image
                    src={plan.img}
                    alt={plan.title}
                    className="max-h-44 object-contain"
                    preview={{
                      mask: (
                        <div className="absolute inset-0 bg-navy-950/70 flex items-center justify-center text-gold-400">
                          <FiZoomIn className="w-7 h-7" />
                        </div>
                      ),
                    }}
                  />
                </div>
                <div className="mt-4">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-gold-600 block mb-0.5">
                    {plan.type}
                  </span>
                  <h3 className="text-base font-bold text-navy-950">{plan.title}</h3>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </Image.PreviewGroup>
      </div>
    </section>
  );
};

export default FloorPlans;
