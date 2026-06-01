"use client";

import { useEffect, useRef, forwardRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

function SplitLine({ text, isArabic }: { text: string; isArabic: boolean }) {
  if (isArabic) {
    return (
      <span className="block overflow-hidden leading-[1.1]">
        <span className="split-line block">{text}</span>
      </span>
    );
  }
  return (
    <span className="block overflow-hidden leading-[0.88]">
      <span className="split-line block">
        {text.split("").map((ch, i) => (
          <span key={i} className="char-unit" style={{ display: "inline-block" }}>
            {ch}
          </span>
        ))}
      </span>
    </span>
  );
}

interface PanelData {
  id: string;
  title: readonly string[];
  subtitle: string;
  desc: string;
  accent: string;
  img: string;
  tint: string;
}

interface PanelProps {
  svc: PanelData;
  index: number;
  total: number;
  headingClass: string;
  isRTL: boolean;
  hudLabel: string;
}

const ServicePanel = forwardRef<HTMLDivElement, PanelProps>(
  ({ svc, index, total, headingClass, isRTL, hudLabel }, ref) => {
    return (
      <div
        ref={ref}
        className="sticky top-0 w-full h-screen overflow-hidden"
        style={{ zIndex: index + 2 }}
      >
        {/* Background image */}
        <div className="svc-img absolute inset-[-8%]" style={{ willChange: "transform" }}>
          <Image
            src={svc.img}
            alt={svc.title.join(" ")}
            fill sizes="120vw"
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
        </div>

        <div className="absolute inset-0" style={{ background: svc.tint }} />
        {/* Side gradient — flipped for RTL so it's dark where the text is */}
        <div
          className="absolute inset-0"
          style={{
            background: isRTL
              ? "linear-gradient(to left, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.35) 55%, transparent 100%)"
              : "linear-gradient(to right, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.25) 55%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.5) 80%, #0a0a0a 100%)" }}
        />
        <div className="cctv-overlay absolute inset-0" />

        {/* Content — use dir=ltr on container so justify-end reliably = RIGHT */}
        <div
          className="svc-content absolute inset-0 flex items-center"
          dir="ltr"
          style={{
            willChange: "opacity, transform",
            justifyContent: isRTL ? "flex-end" : "flex-start",
          }}
        >
          <div
            dir={isRTL ? "rtl" : "ltr"}
            className="max-w-3xl w-full"
            style={{
              paddingLeft:  isRTL ? "1.5rem"                      : "clamp(2.5rem, 5vw, 5rem)",
              paddingRight: isRTL ? "clamp(2.5rem, 5vw, 5rem)"    : "1.5rem",
            }}
          >
            <div className="svc-meta flex items-center gap-5 mb-8">
              <span
                className="font-mono text-[0.6rem] text-gold/80 tracking-[0.3em]"
                style={isRTL ? { fontFamily: "var(--font-cairo)", fontSize: "0.65rem", letterSpacing: "0.1em" } : {}}
              >
                {svc.subtitle}
              </span>
              <span className="w-px h-4 bg-gold/30" />
              <span
                className="font-heading leading-none select-none"
                style={{ fontSize: "clamp(3rem,6vw,5rem)", color: "rgba(255,255,255,0.07)" }}
              >
                {svc.id}
              </span>
            </div>

            <h2
              className={`${headingClass} text-white mb-8`}
              style={{ fontSize: isRTL ? "clamp(3rem, 8vw, 8rem)" : "clamp(3.5rem, 9vw, 9rem)" }}
            >
              {svc.title.map((line, i) => (
                <SplitLine key={i} text={line} isArabic={isRTL} />
              ))}
            </h2>

            <div className="svc-line w-16 h-px bg-gold mb-7" />

            <p
              className="svc-desc text-white/80 text-base md:text-lg leading-relaxed mb-6"
              style={{
                maxWidth: "36rem",
                ...(isRTL ? { fontFamily: "var(--font-cairo)", lineHeight: 1.75 } : {}),
              }}
            >
              {svc.desc}
            </p>

            <p
              className="svc-accent section-label tracking-[0.2em] text-gold"
              style={isRTL ? { fontFamily: "var(--font-cairo)", fontSize: "0.7rem", letterSpacing: "0.08em" } : {}}
            >
              — {svc.accent}
            </p>
          </div>
        </div>

        {/* Large channel number HUD */}
        <div
          className="svc-hud-ch absolute top-1/2 -translate-y-1/2 font-heading text-white pointer-events-none select-none"
          style={{
            fontSize: "clamp(8rem, 20vw, 18rem)",
            opacity: 0.06,
            lineHeight: 1,
            [isRTL ? "left" : "right"]: "4rem",
          }}
          aria-hidden="true"
        >
          {svc.id}
        </div>

        {/* Progress indicators */}
        <div className={`absolute top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-2 ${isRTL ? "left-8" : "right-8"}`}>
          {Array.from({ length: total }).map((_, j) => (
            <div
              key={j}
              className="transition-all duration-500"
              style={{
                width: j === index ? 24 : 6,
                height: 2,
                background: j === index ? "#c9a84c" : "rgba(255,255,255,0.2)",
              }}
            />
          ))}
        </div>

        {/* HUD — top corner */}
        <div
          className={`absolute top-6 font-mono text-[0.58rem] text-white/20 space-y-1 ${isRTL ? "left-8 text-left" : "right-8 text-right"}`}
          dir="ltr"
        >
          <div>ZONE {svc.id}</div>
          <div>STATUS: ACTIVE</div>
        </div>

        {/* First panel service label */}
        {index === 0 && (
          <div
            className={`absolute top-6 font-mono text-[0.6rem] text-gold/50 tracking-[0.3em] ${isRTL ? "right-8" : "left-8"}`}
            dir="ltr"
          >
            {hudLabel}
          </div>
        )}

        <div
          className={`absolute bottom-8 w-8 h-8 border-b border-r border-gold/20 ${isRTL ? "left-8" : "right-8"}`}
        />
      </div>
    );
  }
);
ServicePanel.displayName = "ServicePanel";

export default function Services() {
  const { tr, headingClass, isRTL } = useLanguage();
  const panels = tr.services.panels as unknown as PanelData[];
  const wrapRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      panelRefs.current.forEach((panel, i) => {
        if (!panel) return;

        const img     = panel.querySelector(".svc-img")     as HTMLElement | null;
        const content = panel.querySelector(".svc-content") as HTMLElement | null;
        const meta    = panel.querySelector(".svc-meta")    as HTMLElement | null;
        const line    = panel.querySelector(".svc-line")    as HTMLElement | null;
        const desc    = panel.querySelector(".svc-desc")    as HTMLElement | null;
        const accent  = panel.querySelector(".svc-accent")  as HTMLElement | null;
        const hudCh   = panel.querySelector(".svc-hud-ch") as HTMLElement | null;
        const chars   = panel.querySelectorAll(".char-unit");

        gsap.set(img, { scale: 1, opacity: 1, filter: "none", clipPath: "none" });

        // ── Iris open on first panel ──
        if (i === 0) {
          gsap.set(panel, { clipPath: "circle(0% at 50% 50%)" });
          ScrollTrigger.create({
            trigger: panel,
            start: "top top",
            once: true,
            onEnter: () => {
              document.documentElement.style.setProperty("--ca", "1");
              setTimeout(() => document.documentElement.style.setProperty("--ca", "0"), 80);
              gsap.to(panel, { clipPath: "circle(150% at 50% 50%)", duration: 1.3, ease: "power2.inOut" });
            },
          });
        }

        // ── Entrance ──
        const entryTl = gsap.timeline({ paused: true });

        if (hudCh) {
          entryTl.fromTo(
            hudCh,
            { opacity: 0, scale: 1.3 },
            {
              opacity: 0.55, scale: 1, duration: 0.5, ease: "power2.out",
              onComplete: () => gsap.to(hudCh, { opacity: 0.1, duration: 1.5, delay: 2.5 }),
            },
            0
          );
        }

        entryTl.fromTo(meta,
          { opacity: 0, x: isRTL ? 24 : -24 },
          { opacity: 1, x: 0, duration: 0.55, ease: "power3.out" },
          0.05
        );

        if (isRTL) {
          // Arabic: animate each title line block instead of chars
          const titleLines = panel.querySelectorAll(".split-line");
          entryTl.fromTo(Array.from(titleLines),
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.12, duration: 0.65, ease: "power4.out" },
            0.1
          );
        } else {
          entryTl.fromTo(Array.from(chars),
            { y: 80, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.018, duration: 0.65, ease: "power4.out" },
            0.1
          );
        }

        entryTl
          .fromTo(line,
            { scaleX: 0, transformOrigin: isRTL ? "right center" : "left center" },
            { scaleX: 1, duration: 0.5, ease: "power2.out" },
            0.45
          )
          .fromTo([desc, accent],
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, stagger: 0.1, duration: 0.6, ease: "power3.out" },
            0.52
          );

        // Panel 0 fires with iris; panels 1+ fire earlier so text matches the wipe
        ScrollTrigger.create({
          trigger: panel,
          start: i === 0 ? "top top+=1" : "top 25%",
          onEnter:     () => entryTl.play(),
          onLeaveBack: () => entryTl.reverse(),
        });

        // ── Exit ──
        const nextPanel = panelRefs.current[i + 1];
        if (nextPanel) {
          const nextImg = nextPanel.querySelector(".svc-img") as HTMLElement | null;

          if (nextImg) {
            gsap.fromTo(
              nextImg,
              { clipPath: "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)" },
              {
                clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                ease: "none",
                scrollTrigger: {
                  trigger: nextPanel, start: "top 100%", end: "top top", scrub: 0.8,
                },
              }
            );
          }

          gsap.to(content, {
            x: isRTL ? 28 : -28, opacity: 0, ease: "none",
            scrollTrigger: {
              trigger: nextPanel, start: "top 80%", end: "top 30%", scrub: 0.8,
            },
          });

          gsap.to(img, {
            opacity: 0.55, ease: "none",
            scrollTrigger: {
              trigger: nextPanel, start: "top 100%", end: "top top", scrub: 1.2,
            },
          });
        }
      });
    }, wrapRef);

    return () => ctx.revert();
  }, [isRTL]);

  const hudLabel = (tr.services as { hudLabel: (n: number) => string }).hudLabel(panels.length);

  return (
    <section id="services" ref={wrapRef}>
      <div style={{ height: `${panels.length * 100}vh` }}>
        {panels.map((svc, i) => (
          <ServicePanel
            key={svc.id}
            svc={svc}
            index={i}
            total={panels.length}
            headingClass={headingClass}
            isRTL={isRTL}
            hudLabel={hudLabel}
            ref={(el) => { panelRefs.current[i] = el; }}
          />
        ))}
      </div>
      <div className="relative h-24 bg-black" style={{ zIndex: panels.length + 3 }} />
    </section>
  );
}
