"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { fireFlash } from "@/lib/transitionFlash";
import { useLanguage } from "@/contexts/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const clients = [
  "ALDAR PROPERTIES", "EMAAR GROUP", "MUBADALA", "ETIHAD AIRWAYS",
  "ABU DHABI PORTS", "DP WORLD", "DUBAI AIRPORTS", "MASDAR CITY",
  "KHALIFA FUND", "ADNOC",
];

export default function Clients() {
  const { tr, headingClass, isRTL } = useLanguage();
  const cl = tr.clients;

  const sectionRef = useRef<HTMLElement>(null);
  const track1Ref = useRef<HTMLDivElement>(null);
  const track2Ref = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const scanBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 80%",
        once: true,
        onEnter: () => {
          fireFlash("#c9a84c", 0.12, 0.35);
          const bar = scanBarRef.current;
          if (bar) {
            gsap.to(bar, {
              scaleY: 0, duration: 0.6, ease: "power3.in",
              onComplete: () => gsap.set(bar, { display: "none" }),
            });
          }
        },
      });

      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: titleRef.current, start: "top 65%" } }
      );

      gsap.to(track1Ref.current, { xPercent: -50, duration: 30, ease: "none", repeat: -1 });
      gsap.to(track2Ref.current, { xPercent: 50, duration: 35, ease: "none", repeat: -1 });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="clients" className="py-28 bg-black relative overflow-hidden">
      {/* Broadcast scan cover */}
      <div
        ref={scanBarRef}
        className="absolute inset-0 pointer-events-none"
        style={{ background: "#0a0a0a", zIndex: 30, transformOrigin: "top center" }}
      />

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className={`max-w-7xl mx-auto px-6 mb-16 ${isRTL ? "text-right" : ""}`}>
        <div ref={titleRef} className="opacity-0">
          <p
            className="section-label mb-4"
            style={isRTL ? { fontFamily: "var(--font-cairo)", fontSize: "0.65rem" } : {}}
          >
            — {cl.label} —
          </p>
          <h2
            className={`${headingClass} text-white leading-none`}
            style={{ fontSize: isRTL ? "clamp(3rem,7vw,6rem)" : "clamp(3rem,8vw,6rem)" }}
          >
            {cl.headline1} <span className="text-gold">{cl.headline2}</span>
          </h2>
        </div>
      </div>

      {/* Marquee row 1 */}
      <div className="relative overflow-hidden mb-3">
        <div className="absolute inset-y-0 left-0 w-32 z-10 bg-gradient-to-r from-black to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 z-10 bg-gradient-to-l from-black to-transparent pointer-events-none" />
        <div ref={track1Ref} className="flex gap-0" style={{ width: "max-content" }}>
          {[...clients, ...clients].map((c, i) => <ClientItem key={i} name={c} />)}
        </div>
      </div>

      {/* Marquee row 2 */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-32 z-10 bg-gradient-to-r from-black to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 z-10 bg-gradient-to-l from-black to-transparent pointer-events-none" />
        <div ref={track2Ref} className="flex gap-0" style={{ width: "max-content", transform: "translateX(-50%)" }}>
          {[...clients, ...clients].map((c, i) => <ClientItem key={i} name={c} dimmed />)}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}

function ClientItem({ name, dimmed = false }: { name: string; dimmed?: boolean }) {
  return (
    <div
      className="flex items-center gap-6 px-10 py-6 border-r border-white/5 flex-shrink-0 group cursor-default"
      data-cursor
    >
      <span
        className={`font-heading text-xl md:text-2xl tracking-widest whitespace-nowrap transition-colors duration-300 ${
          dimmed ? "text-white/20 group-hover:text-gold/70" : "text-white/40 group-hover:text-gold"
        }`}
      >
        {name}
      </span>
      <span className="w-1.5 h-1.5 rounded-full bg-gold/20 flex-shrink-0" />
    </div>
  );
}
