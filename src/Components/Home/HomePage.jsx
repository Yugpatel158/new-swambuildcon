import React from "react";
import HeroSection from "./sections/HeroSection";
import ArchitecturalRevealSection from "./sections/ArchitecturalRevealSection";
import SignatureResidencesSection from "./sections/SignatureResidencesSection";
import LegacyAndAmenitiesSection from "./sections/LegacyAndAmenitiesSection";
import LeadershipAndPressSection from "./sections/LeadershipAndPressSection";

const HomePage = () => {
  return (
    <div id="SwamHomePage" className="bg-navy-950">
      <HeroSection />
      <ArchitecturalRevealSection />
      <SignatureResidencesSection />
      <LegacyAndAmenitiesSection />
      <LeadershipAndPressSection />
    </div>
  );
};

export default HomePage;
