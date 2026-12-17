import React, { useRef, useState, useEffect } from "react";

const ImageReveal = ({
  src,
  alt,
  className = "",
  width,
  height,
  direction = "up",
  delay = 0,
}) => {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let timer = null;

    const trigger = () => {
      if (delay > 0) {
        timer = setTimeout(() => setIsVisible(true), delay);
      } else {
        setIsVisible(true);
      }
    };

    // Only auto-trigger immediately if well inside viewport (not peeking at bottom edge)
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.72 && rect.bottom > 80) {
      trigger();
      return () => {
        if (timer) clearTimeout(timer);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          trigger();
          observer.disconnect();
        }
      },
      {
        threshold: 0.25,
        rootMargin: "0px 0px -60px 0px",
      }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [delay]);

  const revealed = isVisible && isLoaded;

  const curtainClass =
    direction === "left"
      ? `origin-right ${revealed ? "scale-x-0" : "scale-x-100"}`
      : direction === "right"
        ? `origin-left ${revealed ? "scale-x-0" : "scale-x-100"}`
        : `origin-top ${revealed ? "scale-y-0" : "scale-y-100"}`;

  const goldEdgeClass =
    direction === "left"
      ? "left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-gold-300 via-gold-400 to-gold-600"
      : direction === "right"
        ? "right-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-gold-300 via-gold-400 to-gold-600"
        : "bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold-600 via-gold-300 to-gold-500";

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden bg-navy-900 ${className}`}
      style={{ width, height }}
    >
      {/* Architectural Navy & Gold Curtain Wipe */}
      <div
        className={`pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-navy-850 via-navy-900 to-navy-950 transform-gpu transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${curtainClass}`}
      >
        {/* Gleaming Gold Leading Edge */}
        <div className={`absolute ${goldEdgeClass} shadow-[0_0_16px_rgba(229,193,101,0.7)]`} />
      </div>

      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        className={`w-full h-full object-cover transform-gpu transition-[opacity,transform] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          revealed ? "opacity-100 scale-100" : "opacity-0 scale-110"
        }`}
      />
    </div>
  );
};

export default ImageReveal;
