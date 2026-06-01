"use client";

import { useEffect, useRef, Suspense } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import { fireFlash } from "@/lib/transitionFlash";
import { useLanguage } from "@/contexts/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const ControlRoomCanvas = dynamic(() => import("./ControlRoomCanvas"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-black" />,
});

export default function ControlRoom() {
  const { tr, headingClass, isRTL } = useLanguage();
  const cr = tr.controlRoom;

  const sectionRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      if (!section) return;

      gsap.set(section, { clipPath: "inset(50% 0% 50% 0%)" });

      ScrollTrigger.create({
        trigger: section,
        start: "top 70%",
        once: true,
        onEnter: () => {
          fireFlash("#000000", 0.5, 0.3);
          gsap.to(section, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.85, ease: "power4.out" });
          gsap.fromTo(
            textRef.current,
            { opacity: 0, scale: 0.96 },
            { opacity: 1, scale: 1, duration: 1, delay: 0.4, ease: "power3.out" }
          );
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="control-room"
      className="relative w-full h-screen overflow-hidden bg-black"
      style={{ willChange: "clip-path" }}
    >
      <div className="absolute inset-0">
        <Suspense fallback={<div className="bg-black w-full h-full" />}>
          <ControlRoomCanvas />
        </Suspense>
      </div>

      <div ref={overlayRef} className="absolute inset-0 bg-black/50" />
      <div className="cctv-overlay absolute inset-0" style={{ zIndex: 2 }} />

      <div className="absolute inset-0 z-10 pointer-events-none">
        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 flex justify-between items-center px-8 py-5 border-b border-white/5" dir="ltr">
          <div className="flex items-center gap-4">
            <span className="w-2 h-2 rounded-full bg-gold" style={{ animation: "blink 1s step-end infinite" }} />
            <span
              className="section-label"
              style={isRTL ? { fontFamily: "var(--font-cairo)", fontSize: "0.6rem" } : {}}
            >
              {cr.topBar}
            </span>
          </div>
          <div className="font-mono text-[0.6rem] text-white/30">{cr.encrypted}</div>
        </div>

        {/* Zone indicators */}
        <div className="absolute left-8 top-1/2 -translate-y-1/2 space-y-2" dir="ltr">
          {["ZONE A", "ZONE B", "ZONE C"].map((zone, i) => (
            <div key={zone} className="flex items-center gap-3">
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: i === 0 ? "#c9a84c" : "rgba(255,255,255,0.3)", animation: i === 0 ? "blink 2s step-end infinite" : "none" }}
              />
              <span className="font-mono text-[0.6rem] text-white/30">{zone}</span>
            </div>
          ))}
        </div>

        {/* Radar */}
        <div className="absolute right-12 bottom-20 w-24 h-24 opacity-30">
          <div className="relative w-full h-full rounded-full border border-gold/40">
            <div className="absolute inset-2 rounded-full border border-gold/20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="absolute top-0 left-1/2 w-px h-1/2 origin-bottom"
                style={{
                  background: "linear-gradient(to top, rgba(201,168,76,0.8), transparent)",
                  animation: "radar-sweep 3s linear infinite",
                  transformOrigin: "50% 100%",
                }}
              />
            </div>
          </div>
          <div className="text-center mt-2 font-mono text-[0.5rem] text-gold/60">RADAR</div>
        </div>
      </div>

      {/* Center text */}
      <div ref={textRef} className="absolute inset-0 flex items-center justify-center z-10 opacity-0">
        <div className="text-center">
          <p
            className="section-label mb-4"
            style={isRTL ? { fontFamily: "var(--font-cairo)", fontSize: "0.65rem" } : {}}
          >
            — {cr.sectionLabel} —
          </p>
          <h2
            className={`${headingClass} text-white leading-none`}
            style={{ fontSize: isRTL ? "clamp(3rem,9vw,8rem)" : "clamp(3rem,10vw,8rem)" }}
          >
            {cr.headline1}<br />
            <span className="text-gold">{cr.headline2}</span>
          </h2>
          <p
            className="mt-6 text-white/50 max-w-md mx-auto text-sm tracking-wider"
            style={isRTL ? { fontFamily: "var(--font-cairo)", lineHeight: 1.7, letterSpacing: "0.04em" } : {}}
          >
            {cr.desc}
          </p>
        </div>
      </div>

      <div className="absolute bottom-8 left-8 z-10 font-mono text-[0.6rem] text-white/20" dir="ltr">
        LAT 24.453° / LON 54.377°
      </div>
      <div
        className="absolute bottom-8 right-8 z-10 font-mono text-[0.6rem] text-gold/40"
        style={isRTL ? { fontFamily: "var(--font-cairo)", fontSize: "0.6rem" } : {}}
      >
        {cr.status}
      </div>
    </section>
  );
}
