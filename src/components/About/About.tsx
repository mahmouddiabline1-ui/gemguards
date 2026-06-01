"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

interface Panel { img: string; label: string; title: string; body: string }

export default function About() {
  const { tr, headingClass, isRTL } = useLanguage();
  const panels = tr.about.panels as unknown as Panel[];

  const autoplay = useRef(
    Autoplay({ delay: 2500, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", direction: isRTL ? "rtl" : "ltr" },
    [autoplay.current]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo  = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  // Re-init on language/direction change
  useEffect(() => {
    emblaApi?.reInit({ direction: isRTL ? "rtl" : "ltr" });
  }, [isRTL, emblaApi]);

  return (
    <section id="about" className="relative bg-black py-24 overflow-hidden">
      {/* Header */}
      <div className={`mb-10 px-10 md:px-16 ${isRTL ? "text-right" : ""}`}>
        <p
          className="section-label mb-3"
          style={isRTL ? { fontFamily: "var(--font-cairo)", fontSize: "0.65rem" } : {}}
        >
          — {tr.about.sideLabel} —
        </p>
        <h2
          className={`${headingClass} text-white leading-none`}
          style={{ fontSize: "clamp(2.8rem, 7vw, 6rem)" }}
        >
          {isRTL ? "قصّتنا" : "OUR"}{" "}
          <span className="text-gold">{isRTL ? "" : "STORY"}</span>
        </h2>
      </div>

      {/* Carousel */}
      <div className="relative">
        {/* Edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none bg-gradient-to-r from-black to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none bg-gradient-to-l from-black to-transparent" />

        <div className="overflow-hidden px-10 md:px-16" ref={emblaRef}>
          <div className="flex" style={{ gap: 16 }}>
            {panels.map((panel, i) => (
              <div
                key={i}
                className="flex-shrink-0 overflow-hidden bg-[#0d0d0d] border border-white/5 hover:border-gold/25 transition-colors duration-300 group"
                style={{ width: "clamp(230px, 22vw, 300px)" }}
                data-cursor
              >
                {/* Image */}
                <div className="relative overflow-hidden" style={{ height: "clamp(160px, 15vw, 200px)" }}>
                  <Image
                    src={panel.img}
                    alt={panel.title}
                    fill
                    sizes="300px"
                    style={{ objectFit: "cover", objectPosition: "center", transition: "transform 0.6s ease" }}
                    className="group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70" />
                </div>

                {/* Content */}
                <div className={`p-5 ${isRTL ? "text-right" : ""}`}>
                  <div className={`w-6 h-px bg-gold mb-3 ${isRTL ? "mr-0 ml-auto" : ""}`} />

                  <p
                    className="section-label mb-1.5 opacity-80"
                    style={isRTL ? { fontFamily: "var(--font-cairo)", fontSize: "0.58rem" } : {}}
                  >
                    {panel.label}
                  </p>

                  <h3
                    className={`${headingClass} text-white leading-none mb-3`}
                    style={{ fontSize: isRTL ? "clamp(1.1rem, 2vw, 1.5rem)" : "clamp(1.3rem, 2vw, 1.7rem)" }}
                  >
                    {panel.title}
                  </h3>

                  <p
                    className="text-white/50 leading-relaxed"
                    style={{
                      fontSize: "0.75rem",
                      display: "-webkit-box",
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      ...(isRTL ? { fontFamily: "var(--font-cairo)", lineHeight: 1.8 } : { lineHeight: 1.65 }),
                    }}
                  >
                    {panel.body}
                  </p>
                </div>

                <div className="h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div dir="ltr" className="flex items-center justify-center gap-5 mt-8 px-10">
        <button
          onClick={scrollPrev}
          className="w-10 h-10 border border-gold/30 flex items-center justify-center text-gold/60 hover:border-gold hover:text-gold hover:bg-gold/5 transition-all duration-300 flex-shrink-0"
          aria-label="Previous"
          data-cursor
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Dots */}
        <div className="flex items-center gap-2">
          {panels.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              className="transition-all duration-300"
              style={{
                width: i === selectedIndex ? 20 : 6,
                height: 2,
                background: i === selectedIndex ? "#c9a84c" : "rgba(255,255,255,0.25)",
                borderRadius: 2,
              }}
              aria-label={`Panel ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={scrollNext}
          className="w-10 h-10 border border-gold/30 flex items-center justify-center text-gold/60 hover:border-gold hover:text-gold hover:bg-gold/5 transition-all duration-300 flex-shrink-0"
          aria-label="Next"
          data-cursor
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Hint */}
      <p
        className="mt-5 text-center text-white/20"
        style={{
          fontSize: "0.5rem",
          letterSpacing: "0.15em",
          ...(isRTL ? { fontFamily: "var(--font-cairo)", fontSize: "0.55rem" } : {}),
        }}
      >
        {isRTL ? "الكاروسيل يتقدم تلقائياً · مرّر فوق للإيقاف" : "AUTO-ADVANCES · HOVER TO PAUSE"}
      </p>
    </section>
  );
}
