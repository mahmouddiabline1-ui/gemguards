"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

// ── Slide data ────────────────────────────────────────────────────────────────
const SLIDES = [
  { img: "/images/hero_guard.png",        ch: "01", labelEn: "VIP PROTECTION",  labelAr: "الحماية الشخصية"  },
  { img: "/images/patrol_scene.png",      ch: "02", labelEn: "NIGHT PATROL",    labelAr: "الدوريات الليلية" },
  { img: "/images/cctv_closeup.png",      ch: "03", labelEn: "SURVEILLANCE",    labelAr: "المراقبة الأمنية" },
  { img: "/images/building_shot.png",     ch: "04", labelEn: "SITE SECURITY",   labelAr: "تأمين المنشآت"   },
  { img: "/images/command_center_ui.png", ch: "05", labelEn: "C2 OPERATIONS",   labelAr: "القيادة والسيطرة" },
];

// ── Clip-path transitions — inspired by codrops/ShapesSlideshow ──────────────
const TRANSITIONS = [
  // diagonal wipe → left
  { from: "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)",
    to:   "polygon(0%   0%, 100% 0%, 100% 100%, 0%   100%)" },
  // iris open
  { from: "circle(0%   at 50% 50%)",
    to:   "circle(150% at 50% 50%)" },
  // bar from top
  { from: "inset(0%   0% 100% 0%)",
    to:   "inset(0%   0%   0% 0%)" },
  // diagonal wipe ← right
  { from: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
    to:   "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" },
  // blast door
  { from: "inset(50% 0% 50% 0%)",
    to:   "inset(0%  0%  0% 0%)" },
];

const HIDDEN  = "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)";
const VISIBLE = "inset(0% 0% 0% 0%)";
const AUTO_MS = 2000;

// ── Sub-components ────────────────────────────────────────────────────────────
function SplitWord({ word, innerRef, isArabic }: { word: string; innerRef: (el: HTMLSpanElement | null) => void; isArabic: boolean }) {
  if (isArabic) {
    // Arabic words sit inline next to each other — no per-line block
    return (
      <span
        className="inline-block overflow-hidden align-bottom"
        style={{ marginInlineStart: "0.18em", lineHeight: 1.15 }}
      >
        <span ref={innerRef} className="inline-block">{word}</span>
      </span>
    );
  }
  return (
    <span className="block overflow-hidden leading-[0.9]">
      <span ref={innerRef} className="block">
        {word.split("").map((ch, i) => (
          <span key={i} className="char-unit" style={{ display: "inline-block" }}>{ch}</span>
        ))}
      </span>
    </span>
  );
}

function ChevronLeft() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M11 4L6 9L11 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function ChevronRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M7 4L12 9L7 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function Hero() {
  const { tr, headingClass, isRTL } = useLanguage();

  // React UI state (only for dots + channel label)
  const [displaySlide, setDisplaySlide] = useState(0);

  // DOM refs
  const sectionRef  = useRef<HTMLElement>(null);
  const bgRef       = useRef<HTMLDivElement>(null);   // Ken Burns + zoom tunnel + parallax
  const slideRefs   = useRef<(HTMLDivElement | null)[]>([]);
  const vigRef      = useRef<HTMLDivElement>(null);
  const textRef     = useRef<HTMLDivElement>(null);
  const hudRef      = useRef<HTMLDivElement>(null);
  const ctaRef      = useRef<HTMLDivElement>(null);
  const tagRef      = useRef<HTMLParagraphElement>(null);
  const arrowRef    = useRef<HTMLDivElement>(null);
  const wordRefs    = useRef<(HTMLSpanElement | null)[]>([]);
  const chLabelRef  = useRef<HTMLDivElement>(null);

  // Slider state (mutable refs — no re-render cost)
  const curRef      = useRef(0);
  const tIdxRef     = useRef(0);
  const animatingRef = useRef(false);
  const timerRef    = useRef<ReturnType<typeof setInterval> | null>(null);

  // ── Slide transition ───────────────────────────────────────────────────────
  const goTo = useCallback((next: number) => {
    if (animatingRef.current) return;
    const cur = curRef.current;
    if (next === cur) return;

    const curEl = slideRefs.current[cur];
    const nxtEl = slideRefs.current[next];
    if (!curEl || !nxtEl) return;

    animatingRef.current = true;
    const t = TRANSITIONS[tIdxRef.current % TRANSITIONS.length];
    tIdxRef.current++;

    // Chromatic aberration spike (same as fireFlash)
    document.documentElement.style.setProperty("--ca", "1");
    setTimeout(() => document.documentElement.style.setProperty("--ca", "0"), 80);

    // Bring next slide to front
    gsap.set(nxtEl, { zIndex: 5, clipPath: t.from });
    gsap.set(curEl, { zIndex: 4 });

    // Flash channel label
    if (chLabelRef.current) {
      gsap.fromTo(chLabelRef.current,
        { opacity: 0, x: isRTL ? 8 : -8 },
        { opacity: 1, x: 0, duration: 0.4, delay: 0.25, ease: "power2.out" }
      );
    }

    gsap.to(nxtEl, {
      clipPath: t.to,
      duration: 0.7,
      ease: "power2.inOut",
      onComplete: () => {
        gsap.set(curEl, { zIndex: 1, clipPath: HIDDEN });
        gsap.set(nxtEl, { zIndex: 2, clipPath: VISIBLE });
        curRef.current = next;
        setDisplaySlide(next);
        animatingRef.current = false;
      },
    });
  }, [isRTL]);

  const nextSlide = useCallback(() => goTo((curRef.current + 1) % SLIDES.length), [goTo]);
  const prevSlide = useCallback(() => goTo((curRef.current - 1 + SLIDES.length) % SLIDES.length), [goTo]);

  // ── Autoplay ───────────────────────────────────────────────────────────────
  const stopAuto  = useCallback(() => { if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; } }, []);
  const startAuto = useCallback(() => { stopAuto(); timerRef.current = setInterval(nextSlide, AUTO_MS); }, [nextSlide, stopAuto]);

  useEffect(() => { startAuto(); return stopAuto; }, [startAuto, stopAuto]);

  // ── GSAP cinematic animations ─────────────────────────────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Ken Burns on background container
      gsap.fromTo(bgRef.current, { scale: 1 }, {
        scale: 1.08, duration: 14, ease: "none", repeat: -1, yoyo: true,
      });

      // Breathing vignette
      gsap.to(vigRef.current, {
        opacity: 0.9, duration: 4.5, ease: "sine.inOut", repeat: -1, yoyo: true,
      });

      // Entrance timeline (after loader)
      const tl = gsap.timeline({ delay: 2.8 });
      tl.fromTo(hudRef.current, { opacity: 0 }, { opacity: 1, duration: 0.7 }, 0);

      wordRefs.current.forEach((el, wi) => {
        if (!el) return;
        if (isRTL) {
          tl.fromTo(el, { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power4.out" }, wi * 0.18);
        } else {
          const chars = el.querySelectorAll(".char-unit");
          tl.fromTo(chars,
            { y: 100, opacity: 0, filter: "blur(10px)" },
            { y: 0, opacity: 1, filter: "blur(0px)", stagger: 0.03, duration: 0.8, ease: "power4.out" },
            wi * 0.16
          );
        }
      });
      tl.fromTo(tagRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, 0.5);
      tl.fromTo(ctaRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 0.8);

      gsap.to(arrowRef.current, { y: 9, duration: 1.3, ease: "sine.inOut", repeat: -1, yoyo: true, delay: 3.6 });

      // ── Scroll effects ──
      gsap.to(bgRef.current, {
        yPercent: 12, ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "50% top", scrub: 1.6 },
      });

      gsap.to([textRef.current, hudRef.current], {
        opacity: 0, y: -30, scale: 0.95, ease: "power2.in",
        scrollTrigger: { trigger: sectionRef.current, start: "45% top", end: "70% top", scrub: 1 },
      });

      // Zoom tunnel — camera enters the scene
      gsap.to(bgRef.current, {
        scale: 6, filter: "blur(28px)", ease: "power3.in",
        scrollTrigger: { trigger: sectionRef.current, start: "55% top", end: "bottom top", scrub: 1.2 },
      });

      gsap.to(vigRef.current, {
        opacity: 1, backgroundColor: "rgba(0,0,0,0.85)", ease: "power2.in",
        scrollTrigger: { trigger: sectionRef.current, start: "60% top", end: "bottom top", scrub: 1 },
      });

      const caObj = { val: 0 };
      gsap.to(caObj, {
        val: 1, ease: "power2.in",
        scrollTrigger: {
          trigger: sectionRef.current, start: "55% top", end: "bottom top", scrub: 1,
          onUpdate: () => document.documentElement.style.setProperty("--ca", String(caObj.val)),
          onLeave:  () => document.documentElement.style.setProperty("--ca", "0"),
        },
      });
    }, sectionRef);

    // Mouse multi-layer parallax on bg container
    const onMouse = (e: MouseEvent) => {
      const cx = e.clientX / window.innerWidth  - 0.5;
      const cy = e.clientY / window.innerHeight - 0.5;
      gsap.to(bgRef.current, { x: cx * 24, y: cy * 14, duration: 2.2, ease: "power2.out" });
    };
    window.addEventListener("mousemove", onMouse, { passive: true });

    return () => { ctx.revert(); window.removeEventListener("mousemove", onMouse); };
  }, [isRTL]);

  const slide = SLIDES[displaySlide];

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden flex items-center justify-center"
      onMouseEnter={stopAuto}
      onMouseLeave={startAuto}
    >
      {/* ── Gradient back-wall ── */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 55% 40%, #1c1c1e 0%, #0a0a0a 70%)", zIndex: 0 }} />

      {/* ── Slides (Ken Burns + zoom tunnel applied to wrapper) ── */}
      <div ref={bgRef} className="absolute inset-[-12%]" style={{ zIndex: 1, willChange: "transform, filter" }}>
        {SLIDES.map((s, i) => (
          <div
            key={s.img}
            ref={(el) => { slideRefs.current[i] = el; }}
            className="absolute inset-0"
            style={{ zIndex: i === 0 ? 2 : 1, clipPath: i === 0 ? VISIBLE : HIDDEN }}
          >
            <Image
              src={s.img}
              alt={s.labelEn}
              fill
              priority={i === 0}
              sizes="130vw"
              style={{ objectFit: "cover", objectPosition: "center" }}
            />
          </div>
        ))}
      </div>

      {/* ── Vignette + gradients ── */}
      <div ref={vigRef} className="absolute inset-0" style={{ zIndex: 2, background: "radial-gradient(ellipse at 50% 50%, transparent 35%, rgba(0,0,0,0.72) 100%)", opacity: 0.7 }} />
      <div className="absolute inset-0" style={{ zIndex: 3, background: "linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, transparent 30%, rgba(0,0,0,0.6) 75%, #0a0a0a 100%)" }} />
      <div className="cctv-overlay absolute inset-0" style={{ zIndex: 4 }} />

      {/* ── HUD top bar ── */}
      <div ref={hudRef} className="absolute top-0 left-0 right-0 z-20 flex justify-between items-center px-8 py-5" style={{ borderBottom: "1px solid rgba(255,255,255,0.04)", opacity: 0 }} dir="ltr">
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-gold" style={{ animation: "blink 1.2s step-end infinite" }} />
          <span className="font-mono text-[0.6rem] text-white/40 tracking-widest">
            CAM-{slide.ch} · LIVE
          </span>
        </div>
        <span className="font-mono text-[0.6rem] text-white/20">24.4538°N 54.3773°E</span>
        <span className="font-mono text-[0.6rem] text-white/20 hidden md:block">RES 4K · ZOOM ×1.0</span>
      </div>

      {/* ── Corner brackets ── */}
      {(["top-20 left-6", "top-20 right-6", "bottom-20 left-6", "bottom-20 right-6"] as const).map((pos, i) => (
        <div key={i} className={`absolute ${pos} w-8 h-8 opacity-25 z-20`} style={{
          borderTop:    i < 2   ? "1px solid #c9a84c" : "none",
          borderBottom: i >= 2  ? "1px solid #c9a84c" : "none",
          borderLeft:   i % 2 === 0 ? "1px solid #c9a84c" : "none",
          borderRight:  i % 2 === 1 ? "1px solid #c9a84c" : "none",
        }} />
      ))}

      {/* ── Main hero text ── */}
      <div ref={textRef} className="hero-text relative z-20 text-center px-6 max-w-6xl mx-auto" style={{ willChange: "opacity, transform" }}>
        <p
          className="section-label opacity-75"
          style={{
            marginBottom: isRTL ? "1rem" : "2.5rem",
            letterSpacing: isRTL ? "0.12em" : "0.35em",
            ...(isRTL ? { fontFamily: "var(--font-cairo)" } : {}),
          }}
        >
          {tr.hero.topLabel}
        </p>

        <h1 className={`${headingClass} leading-none text-white`}
          style={{
            fontSize: isRTL ? "clamp(1.8rem, 5.5vw, 4.5rem)" : "clamp(3.5rem, 12vw, 12rem)",
            // Arabic: allow words to wrap naturally side-by-side
            lineHeight: isRTL ? 1.2 : 0.9,
            textAlign: isRTL ? "right" : "center",
          }}>
          {tr.hero.headline.map((word, i) => (
            <SplitWord key={i} word={word} isArabic={isRTL}
              innerRef={(el) => { wordRefs.current[i] = el; }} />
          ))}
        </h1>

        <p
          ref={tagRef}
          className="text-white/60 uppercase opacity-0"
          style={isRTL
            ? { fontFamily: "var(--font-cairo)", letterSpacing: "0.06em", fontWeight: 500, fontSize: "0.9rem", marginTop: "1.5rem" }
            : { letterSpacing: "0.28em", fontSize: "0.875rem", marginTop: "2.5rem" }}
        >
          {tr.hero.tagline} <span className="text-gold">{tr.hero.taglineAccent}</span> {tr.hero.taglineSuffix}
        </p>

        <div ref={ctaRef} className="mt-12 flex items-center justify-center gap-8 flex-wrap opacity-0">
          <a href="#contact"
            className="group relative px-12 py-4 border border-gold text-gold overflow-hidden"
            style={isRTL
              ? { fontFamily: "var(--font-cairo)", fontWeight: 700, fontSize: "1.1rem", letterSpacing: "0.06em" }
              : { fontFamily: "var(--font-bebas)", fontSize: "1.25rem", letterSpacing: "0.15em" }}
            data-cursor>
            <span className="relative z-10 group-hover:text-black transition-colors duration-300">{tr.hero.ctaPrimary}</span>
            <span className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
          </a>
          <a href="#services"
            className="text-white/45 text-xs tracking-[0.25em] uppercase flex items-center gap-3 hover:text-gold transition-colors"
            style={isRTL ? { fontFamily: "var(--font-cairo)", fontSize: "0.8rem", letterSpacing: "0.05em" } : {}}
            data-cursor>
            <span className="h-px w-7 bg-current" />
            {tr.hero.ctaSecondary}
          </a>
        </div>
      </div>

      {/* ── Slider — Prev / Next buttons ── */}
      <button
        onClick={prevSlide}
        className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 border border-gold/35 flex items-center justify-center text-gold/65 hover:border-gold hover:text-gold hover:bg-black/30 transition-all duration-300 backdrop-blur-sm"
        aria-label="Previous"
        data-cursor
      >
        <ChevronLeft />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 border border-gold/35 flex items-center justify-center text-gold/65 hover:border-gold hover:text-gold hover:bg-black/30 transition-all duration-300 backdrop-blur-sm"
        aria-label="Next"
        data-cursor
      >
        <ChevronRight />
      </button>

      {/* ── CCTV channel label (bottom side, per slide) ── */}
      <div
        ref={chLabelRef}
        className={`absolute z-30 font-mono text-[0.57rem] text-white/45 flex items-center gap-2`}
        style={{
          bottom: "5.2rem",
          [isRTL ? "right" : "left"]: "1.5rem",
        }}
        dir="ltr"
      >
        <span className="text-gold" style={{ animation: "blink 1.8s step-end infinite" }}>▶</span>
        <span>CH-{slide.ch} · {isRTL ? slide.labelAr : slide.labelEn}</span>
      </div>

      {/* ── Slide progress / dot indicators ── */}
      <div className="absolute z-30 flex items-center gap-2.5" style={{ bottom: "5.2rem", left: "50%", transform: "translateX(-50%)" }}>
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
            className="transition-all duration-300 rounded-full"
            style={{
              width:   i === displaySlide ? 24 : 6,
              height:  i === displaySlide ? 3  : 3,
              background: i === displaySlide ? "#c9a84c" : "rgba(255,255,255,0.25)",
              borderRadius: i === displaySlide ? 2 : "50%",
            }}
          />
        ))}
      </div>

      {/* ── Slide counter (top right of slide area) ── */}
      <div className="absolute top-20 right-8 z-20 font-mono text-[0.58rem] text-white/25 text-right" dir="ltr">
        <span className="text-gold/60">{String(displaySlide + 1).padStart(2, "0")}</span>
        <span className="mx-1">/</span>
        <span>{String(SLIDES.length).padStart(2, "0")}</span>
      </div>

      {/* ── Scroll arrow ── */}
      <div ref={arrowRef} className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <span className="section-label text-[0.55rem] tracking-[0.35em]"
          style={isRTL ? { fontFamily: "var(--font-cairo)", fontSize: "0.6rem" } : {}}>
          {tr.hero.scroll}
        </span>
        <svg width="14" height="22" viewBox="0 0 14 22" fill="none">
          <rect x="0.5" y="0.5" width="13" height="21" rx="6.5" stroke="rgba(201,168,76,0.4)" />
          <rect x="6" y="4" width="2" height="5" rx="1" fill="#c9a84c" />
        </svg>
      </div>
    </section>
  );
}
