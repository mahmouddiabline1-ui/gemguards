"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { fireFlash } from "@/lib/transitionFlash";
import { useLanguage } from "@/contexts/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

export default function Stats() {
  const { tr, headingClass, isRTL } = useLanguage();
  const st = tr.stats;

  const sectionRef = useRef<HTMLElement>(null);
  const countersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const titleRef = useRef<HTMLDivElement>(null);
  const topMaskRef = useRef<HTMLDivElement>(null);
  const botMaskRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      if (!section) return;

      ScrollTrigger.create({
        trigger: section,
        start: "top 75%",
        once: true,
        onEnter: () => {
          fireFlash("#000000", 0.45, 0.3);
          gsap
            .timeline()
            .to(topMaskRef.current, { yPercent: -100, duration: 0.65, ease: "power3.in" }, 0)
            .to(botMaskRef.current, { yPercent: 100, duration: 0.65, ease: "power3.in" }, 0)
            .fromTo(
              titleRef.current,
              { opacity: 0, y: 40 },
              { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
              0.3
            );
        },
      });

      st.items.forEach(({ value }, i) => {
        const el = countersRef.current[i];
        const obj = { val: 0 };
        gsap.to(obj, {
          val: value,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => { if (el) el.textContent = Math.round(obj.val).toString(); },
          scrollTrigger: { trigger: el, start: "top 80%" },
        });

        const card = el?.parentElement?.parentElement ?? null;
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, delay: i * 0.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [st.items]);

  return (
    <section ref={sectionRef} id="stats" className="relative py-32 px-6 bg-gunmetal overflow-hidden">
      {/* Scoreboard masks */}
      <div ref={topMaskRef} className="absolute pointer-events-none" style={{ inset: "0 0 50% 0", background: "#1c1c1e", zIndex: 50 }} />
      <div ref={botMaskRef} className="absolute pointer-events-none" style={{ inset: "50% 0 0 0", background: "#1c1c1e", zIndex: 50 }} />

      <div
        className="absolute inset-0 flex items-center justify-center font-heading text-[25vw] text-white/[0.02] pointer-events-none select-none leading-none"
        aria-hidden="true"
      >
        {isRTL ? "ثقة" : "TRUST"}
      </div>

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="max-w-7xl mx-auto relative">
        <div ref={titleRef} className={`mb-20 opacity-0 ${isRTL ? "text-right" : ""}`}>
          <p
            className="section-label mb-4"
            style={isRTL ? { fontFamily: "var(--font-cairo)", fontSize: "0.65rem" } : {}}
          >
            — {st.label} —
          </p>
          <h2
            className={`${headingClass} text-white leading-none`}
            style={{ fontSize: isRTL ? "clamp(3rem,7vw,6rem)" : "clamp(3rem,8vw,7rem)" }}
          >
            {st.headline1}<br />
            <span className="text-gold">{st.headline2}</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          {st.items.map((stat, i) => (
            <div
              key={stat.label}
              className={`relative p-10 bg-gunmetal group hover:bg-black/30 transition-colors duration-500 opacity-0 ${isRTL ? "text-right" : ""}`}
            >
              <div className={`absolute top-4 w-5 h-5 border-t border-gold/20 group-hover:border-gold/60 transition-colors duration-300 ${isRTL ? "right-4 border-r" : "left-4 border-l"}`} />

              <div className={`flex items-end gap-1 mb-3 ${isRTL ? "flex-row-reverse justify-end" : ""}`}>
                <span
                  ref={(el) => { countersRef.current[i] = el; }}
                  className="font-heading text-[5rem] md:text-[7rem] leading-none text-white tabular-nums"
                >
                  0
                </span>
                <span className="font-heading text-4xl md:text-5xl text-gold mb-3">{stat.suffix}</span>
              </div>

              <p
                className="section-label"
                style={isRTL ? { fontFamily: "var(--font-cairo)", fontSize: "0.65rem" } : {}}
              >
                {stat.label}
              </p>

              <div className={`absolute bottom-0 h-px w-0 bg-gold group-hover:w-full transition-all duration-500 ${isRTL ? "right-0" : "left-0"}`} />
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
    </section>
  );
}
