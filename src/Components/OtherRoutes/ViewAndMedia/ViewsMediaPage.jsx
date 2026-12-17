import { useEffect, useState } from "react";
import CommonHeader from "../CommonHeader/CommonHeader";
import ImageReveal from "../../Common/ImageReveal/ImageReveal";
import ScrollReveal from "../../Common/ScrollReveal/ScrollReveal";
import { FiZoomIn, FiX } from "react-icons/fi";

const photos = [
  { id: 1, image: "/Images/swam symphony/Swam symphony  Dhruvin sir _page-0003.jpg", title: "Swam Symphony Elevation", project: "Swam Symphony" },
  { id: 2, image: "/Images/swam symphony/Swam symphony  Dhruvin sir _page-0004.jpg", title: "Swam Symphony Entrance", project: "Swam Symphony" },
  { id: 3, image: "/Images/swam symphony/Swam symphony  Dhruvin sir _page-0005.jpg", title: "Swam Symphony Balcony", project: "Swam Symphony" },
  { id: 4, image: "/Images/SignteImages/1.jpeg", title: "Signet Living Space", project: "Signet" },
  { id: 5, image: "/Images/SignteImages/2.jpeg", title: "Signet Contemporary Hall", project: "Signet" },
  { id: 6, image: "/Img/Shypram HightsDHRUVIN SIR_page-0004.jpg", title: "Shypram Heights Perspective", project: "Shypram Heights" },
  { id: 7, image: "/Img/Shypram HightsDHRUVIN SIR_page-0010.jpg", title: "Living & Dining Architecture", project: "Shypram Heights" },
  { id: 8, image: "/Img/Shypram HightsDHRUVIN SIR_page-0011.jpg", title: "Signature Master Suite", project: "Shypram Heights" },
  { id: 9, image: "/Img/Swam symphony  Dhruvin sir_page-0008.jpg", title: "Serene Exterior Greenery", project: "Swam Symphony" },
  { id: 10, image: "/Img/Swam symphony  Dhruvin sir_page-0009.jpg", title: "Curated Clubhouse Amenities", project: "Swam Symphony" },
  { id: 11, image: "/Img/Shypram HightsDHRUVIN SIR_page-0014.jpg", title: "Panoramic Balcony Experience", project: "Shypram Heights" },
];

const ViewsMediaPage = () => {
  const [lightboxImage, setLightboxImage] = useState(null);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const projectFilters = ["All", "Signet", "Swam Symphony", "Shypram Heights"];
  const visiblePhotos = filter === "All" ? photos : photos.filter((p) => p.project === filter);

  return (
    <div className="bg-white text-navy-950 min-h-screen">
      <CommonHeader
        title="Architectural Views & Media"
        backgroundImage="/Images/SignetHeroImage.jpeg"
        pageName="GALLERY"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Views & Media", path: "/gallery" },
        ]}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex flex-wrap items-center gap-3 pb-8 mb-12 border-b border-slate-200">
          {projectFilters.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-5 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                filter === tab
                  ? "bg-navy-950 text-white"
                  : "bg-slate-100 text-navy-900 hover:bg-slate-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {visiblePhotos.map((item, index) => (
            <ScrollReveal key={item.id} variant="fade-up" delay={(index % 3) * 60}>
              <div
                onClick={() => setLightboxImage(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && setLightboxImage(item)}
                className="group cursor-pointer"
              >
                <div className="relative h-72 rounded-lg overflow-hidden bg-slate-100 mb-3 shadow-md">
                  <ImageReveal
                    src={item.image}
                    alt={item.title}
                    direction="up"
                    className="w-full h-full"
                  />
                  <div className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-navy-950/80 text-gold-400 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <FiZoomIn className="w-4 h-4" />
                  </div>
                </div>
                <span className="text-[11px] font-semibold tracking-widest uppercase text-gold-600 block">
                  {item.project}
                </span>
                <h3 className="font-display text-xl font-medium text-navy-950 group-hover:text-gold-600 transition-colors">
                  {item.title}
                </h3>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxImage(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 text-white hover:bg-gold-400 hover:text-navy-950 flex items-center justify-center transition-colors z-50"
            aria-label="Close image modal"
          >
            <FiX className="w-5 h-5" />
          </button>

          <div
            className="relative max-w-5xl max-h-[85vh] w-full rounded-lg overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxImage.image}
              alt={lightboxImage.title}
              className="w-full h-full max-h-[76vh] object-contain bg-navy-950"
            />
            <div className="p-4 bg-navy-950 text-center border-t border-white/10">
              <span className="text-[11px] uppercase tracking-widest text-gold-400 block">
                {lightboxImage.project}
              </span>
              <h4 className="text-white font-medium text-base">{lightboxImage.title}</h4>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewsMediaPage;
