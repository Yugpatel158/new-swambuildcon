import React, { useState } from "react";
import VideoContainer from "./VideoContainer/VideoContainer";
import FloorPlans from "./FloorPlans/FloorPlans";
import { FaDownload, FaSpinner } from "react-icons/fa";
import ImageReveal from "../../Common/ImageReveal/ImageReveal";
import AnimatedCounter from "../../Common/AnimatedCounter/AnimatedCounter";
import ScrollReveal from "../../Common/ScrollReveal/ScrollReveal";
import CommonHeader from "../CommonHeader/CommonHeader";

const Signet = () => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      const link = document.createElement("a");
      link.href = "/Images/Broucher/Signet Final Brochure.pdf";
      link.download = "Signet_Final_Brochure.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setIsDownloading(false);
    }, 800);
  };

  return (
    <div className="bg-white text-navy-950 min-h-screen">
      <CommonHeader
        title="Signet — New Ranip, Ahmedabad"
        backgroundImage="/Images/projectsImages/HomeCarousal1.jpeg"
        pageName="SIGNATURE RESIDENCE"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: "Signet", path: "/signet" },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          <ScrollReveal variant="fade-right" className="lg:col-span-8">
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-navy-950 mb-4">
              Innovatively Designed Residences with Expansive Balconies
            </h2>
            <p className="text-slate-600 font-light text-base sm:text-lg leading-relaxed max-w-3xl">
              An elevated sanctuary where sculptural interiors, panoramic urban views, and
              thoughtfully planned 3 &amp; 4 BHK spaces seamlessly blend comfort, style, and everyday ease.
            </p>
          </ScrollReveal>

          <ScrollReveal variant="fade-left" className="lg:col-span-4 flex justify-start lg:justify-end">
            <div className="p-6 rounded-lg bg-navy-950 text-white flex items-center gap-4 shadow-xl">
              <span className="font-display text-5xl font-semibold text-gold-400">
                <AnimatedCounter target="20" suffix="+" />
              </span>
              <span className="text-xs uppercase tracking-widest text-slate-300 font-semibold leading-snug">
                Curated <br />
                <span className="text-white">Lifestyle Amenities</span>
              </span>
            </div>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-lg bg-slate-50 border border-slate-200 space-y-5">
              <p className="text-slate-600 font-light text-base leading-relaxed">
                Experience the calm and elegance of spacious 3 &amp; 4 BHK layouts. Download our
                complete project specification brochure including unit plans and amenity maps.
              </p>

              <button
                type="button"
                onClick={handleDownload}
                disabled={isDownloading}
                className="w-full inline-flex items-center justify-center gap-3 py-4 px-6 text-xs font-semibold uppercase tracking-[0.16em] rounded-sm bg-navy-950 hover:bg-navy-850 text-white transition-colors disabled:opacity-70"
              >
                {isDownloading ? (
                  <>
                    <FaSpinner className="animate-spin text-gold-400" />
                    <span>Preparing Brochure...</span>
                  </>
                ) : (
                  <>
                    <FaDownload className="text-gold-400" />
                    <span>Download Signet Brochure</span>
                  </>
                )}
              </button>
            </div>

            <div className="rounded-lg overflow-hidden shadow-md h-72">
              <ImageReveal
                src="/Images/SignteImages/1.jpeg"
                alt="Signet Interior Detail"
                direction="up"
                className="w-full h-full"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-lg overflow-hidden shadow-xl h-[380px] sm:h-[520px]">
              <ImageReveal
                src="/Images/SignteImages/2.jpeg"
                alt="Signet Luxury Living Room"
                direction="left"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>

      <VideoContainer />
      <FloorPlans />
    </div>
  );
};

export default Signet;
