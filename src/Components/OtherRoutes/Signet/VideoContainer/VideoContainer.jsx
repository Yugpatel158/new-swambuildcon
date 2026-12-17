import React, { useRef, useState } from "react";
import { FaPlay, FaPause } from "react-icons/fa";
import ScrollReveal from "../../../Common/ScrollReveal/ScrollReveal";

const VideoContainer = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="py-16 bg-navy-950 text-white px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal variant="fade-up" className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-gold-400 block mb-3">
            AERIAL PERSPECTIVE
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-white">
            Signet Drone Walkthrough
          </h2>
        </ScrollReveal>

        <div className="max-w-5xl mx-auto relative rounded-lg overflow-hidden border border-white/15 shadow-2xl bg-black">
          <video
            ref={videoRef}
            className="w-full aspect-video object-cover cursor-pointer"
            autoPlay
            controls
            muted
            loop
            playsInline
            onClick={togglePlay}
          >
            <source src="/Images/DroneVideo/SIGNETDroneVideo.mp4" type="video/mp4" />
          </video>

          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause Video" : "Play Video"}
            className="absolute bottom-6 right-6 w-11 h-11 rounded-full bg-gold-400 text-navy-950 flex items-center justify-center shadow-lg hover:scale-105 transition-transform z-20"
          >
            {isPlaying ? <FaPause size={14} /> : <FaPlay size={14} className="ml-0.5" />}
          </button>
        </div>
      </div>
    </section>
  );
};

export default VideoContainer;
