"use client";

import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

// ── Card (no flip — content always visible) ───────────────────────────────────
interface Panel { img: string; label: string; title: string; body: string }

function AboutCard({ panel, headingClass, isRTL }: { panel: Panel; headingClass: string; isRTL: boolean }) {
  return (
    <div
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
        <div className="cctv-overlay absolute inset-0" />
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
  );
}

// ── Arrow buttons (fixed semantic: left=prev, right=next regardless of RTL) ───
function NavBtn({ dir, onClick }: { dir: "left" | "right"; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-10 h-10 border border-gold/30 flex items-center justify-center text-gold/60 hover:border-gold hover:text-gold hover:bg-gold/5 transition-all duration-300 flex-shrink-0"
      aria-label={dir === "left" ? "Previous" : "Next"}
      data-cursor
    >
      {dir === "left" ? (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}

// ── Main ───────────────────────────────────────────────────────────────────────
const POOL_SETS = 6; // 4 panels × 6 = 24 items → effectively infinite

export default function About() {
  const { tr, headingClass, isRTL } = useLanguage();
  const panels = tr.about.panels as unknown as Panel[];

  // Build large pool so we never hit the boundary in practice
  const pool = useMemo(
    () => Array.from({ length: POOL_SETS }, () => panels).flat(),
    [panels]
  );

  const startIdx = panels.length * Math.floor(POOL_SETS / 2); // centre of pool = 12

  const sectionRef  = useRef<HTMLElement>(null);
  const scanBarRef  = useRef<HTMLDivElement>(null);
  const trackRef    = useRef<HTMLDivElement>(null);
  const stepRef     = useRef(316);   // card width + gap (measured)
  const idxRef      = useRef(startIdx);
  const isAnimRef   = useRef(false);
  const timerRef    = useRef<ReturnType<typeof setInterval> | null>(null);

  const [displayIdx, setDisplayIdx] = useState(startIdx);

  // ── Measure card step (card + gap) ─────────────────────────────────────────
  const measure = useCallback(() => {
    const first = trackRef.current?.children[0] as HTMLElement | null;
    if (!first || !trackRef.current) return;
    const style = window.getComputedStyle(trackRef.current);
    const gap = parseFloat(style.gap) || 16;
    stepRef.current = first.offsetWidth + gap;
    // Snap track to current index without animation
    gsap.set(trackRef.current, { x: -(idxRef.current * stepRef.current) });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure, pool]);

  // Reset when panels change (language switch)
  useEffect(() => {
    idxRef.current = startIdx;
    setDisplayIdx(startIdx);
    // Measure after pool re-renders
    requestAnimationFrame(measure);
  }, [panels, startIdx, measure]);

  // ── Navigation ─────────────────────────────────────────────────────────────
  const goTo = useCallback((next: number) => {
    if (isAnimRef.current) return;
    if (next < 0 || next >= pool.length) return;
    isAnimRef.current = true;
    idxRef.current = next;
    setDisplayIdx(next);
    gsap.to(trackRef.current, {
      x: -(next * stepRef.current),
      duration: 0.52,
      ease: "power2.inOut",
      onComplete: () => {
        isAnimRef.current = false;
        // Seamless infinite loop: jump to equivalent position near centre
        const N = panels.length;
        const cur = idxRef.current;
        if (cur < N) {
          const newIdx = cur + N * (POOL_SETS - 2);
          idxRef.current = newIdx;
          setDisplayIdx(newIdx);
          gsap.set(trackRef.current, { x: -(newIdx * stepRef.current) });
        } else if (cur >= N * (POOL_SETS - 1)) {
          const newIdx = cur - N * (POOL_SETS - 2);
          idxRef.current = newIdx;
          setDisplayIdx(newIdx);
          gsap.set(trackRef.current, { x: -(newIdx * stepRef.current) });
        }
      },
    });
  }, [pool.length, panels.length]);

  // Arrows: left = always "prev" (lower index), right = always "next" (higher index)
  // In RTL the visual content order is reversed so we swap the semantic direction
  const onLeft  = useCallback(() => goTo(idxRef.current + (isRTL ? 1 : -1)), [goTo, isRTL]);
  const onRight = useCallback(() => goTo(idxRef.current + (isRTL ? -1 : 1)), [goTo, isRTL]);

  // ── Autoplay ────────────────────────────────────────────────────────────────
  const stopAuto  = useCallback(() => { if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; } }, []);
  const startAuto = useCallback(() => {
    stopAuto();
    timerRef.current = setInterval(() => goTo(idxRef.current + (isRTL ? -1 : 1)), 2000);
  }, [stopAuto, goTo, isRTL]);

  useEffect(() => { startAuto(); return stopAuto; }, [startAuto, stopAuto]);

  // ── Dot indicator: which "real" panel slot is centred ──────────────────────
  const realSlot = displayIdx % panels.length;

  // ── Section entry animation ─────────────────────────────────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      if (!section) return;
      gsap.set(section, { x: isRTL ? "-6vw" : "6vw", opacity: 0 });
      ScrollTrigger.create({
        trigger: section,
        start: "top 80%",
        once: true,
        onEnter: () => {
          gsap.to(section, { x: 0, opacity: 1, duration: 1.0, ease: "power3.out" });
          const bar = scanBarRef.current;
          if (bar) {
            gsap.fromTo(bar, { top: 0, opacity: 1 }, {
              top: "100%", duration: 0.6, ease: "none",
              onComplete: () => gsap.set(bar, { display: "none" }),
            });
          }
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [isRTL]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative bg-black py-24 overflow-hidden"
      style={{ willChange: "transform" }}
      onMouseEnter={stopAuto}
      onMouseLeave={startAuto}
    >
      {/* Gold scan bar */}
      <div
        ref={scanBarRef}
        className="absolute left-0 right-0 pointer-events-none"
        style={{
          height: 2, top: 0, zIndex: 30,
          background: "linear-gradient(to right, transparent, #c9a84c 40%, #c9a84c 60%, transparent)",
        }}
      />

      {/* Section header */}
      <div className={`mb-10 px-10 md:px-16 ${isRTL ? "text-right" : ""}`}>
        <p className="section-label mb-3" style={isRTL ? { fontFamily: "var(--font-cairo)", fontSize: "0.65rem" } : {}}>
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

      {/* ── Carousel track ── */}
      <div className="relative">
        {/* Edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none bg-gradient-to-r from-black to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none bg-gradient-to-l from-black to-transparent" />

        <div className="overflow-hidden px-10 md:px-16">
          <div
            ref={trackRef}
            className="flex"
            style={{ gap: 16, willChange: "transform" }}
          >
            {pool.map((panel, i) => (
              <AboutCard
                key={i}
                panel={panel}
                headingClass={headingClass}
                isRTL={isRTL}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Controls ── */}
      <div dir="ltr" className="flex items-center justify-center gap-5 mt-8 px-10">
        {/* Left arrow — always visually on left, semantically "prev" in LTR, "next" in RTL */}
        <NavBtn dir="left" onClick={onLeft} />

        {/* Dots */}
        <div className="flex items-center gap-2">
          {panels.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                stopAuto();
                // jump to this panel in the current pool set
                const base = Math.floor(displayIdx / panels.length) * panels.length;
                goTo(base + i);
                startAuto();
              }}
              className="transition-all duration-300"
              style={{
                width: i === realSlot ? 20 : 6,
                height: 2,
                background: i === realSlot ? "#c9a84c" : "rgba(255,255,255,0.25)",
                borderRadius: 2,
              }}
              aria-label={`Panel ${i + 1}`}
            />
          ))}
        </div>

        {/* Right arrow — always visually on right, semantically "next" in LTR, "prev" in RTL */}
        <NavBtn dir="right" onClick={onRight} />
      </div>

      {/* Hint */}
      <p
        className="mt-5 text-center text-white/18"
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
