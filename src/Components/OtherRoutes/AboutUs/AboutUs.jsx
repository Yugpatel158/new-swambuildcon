import React from "react";
import CommonHeader from "../CommonHeader/CommonHeader";
import OurVision from "../OurVision/OurVision";
import OurMission from "../OurMission/OurMission";
import OurHistory from "../OurHistory/OurHistory";

const AboutUs = () => {
  return (
    <div id="AboutUsContainer" className="bg-white text-navy-950">
      <CommonHeader
        title="Transforming Spaces With Excellence"
        backgroundImage="/Images/AboutHomeImage.jpeg"
        pageName="ABOUT US"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ]}
      />
      <OurVision />
      <OurMission />
      <OurHistory />
    </div>
  );
};

export default AboutUs;
