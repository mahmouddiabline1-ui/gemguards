"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const loaderRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const obj = { value: 0 };
    const tl = gsap.timeline();

    tl.to(obj, {
      value: 100,
      duration: 2.2,
      ease: "power2.inOut",
      onUpdate: () => setCount(Math.round(obj.value)),
    })
      .to(loaderRef.current, {
        yPercent: -100,
        duration: 1,
        ease: "power3.inOut",
        delay: 0.3,
        onComplete,
      });
  }, [onComplete]);

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[10000] bg-black flex items-center justify-center overflow-hidden"
    >
      {/* CCTV scan lines */}
      <div className="cctv-overlay" />
      <div className="scan-line" />

      {/* Corner brackets */}
      <div className="absolute top-8 left-8 w-10 h-10 border-t-2 border-l-2 border-gold opacity-50" />
      <div className="absolute top-8 right-8 w-10 h-10 border-t-2 border-r-2 border-gold opacity-50" />
      <div className="absolute bottom-8 left-8 w-10 h-10 border-b-2 border-l-2 border-gold opacity-50" />
      <div className="absolute bottom-8 right-8 w-10 h-10 border-b-2 border-r-2 border-gold opacity-50" />

      {/* Top bar with timestamp */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 flex items-center gap-4">
        <span className="section-label">REC</span>
        <span
          className="text-xs font-mono text-gold opacity-70"
          style={{ animation: "blink 1s step-end infinite" }}
        >
          ●
        </span>
        <span className="section-label">CAM-01</span>
      </div>

      {/* Center content */}
      <div className="flex flex-col items-center gap-10">
        {/* Logo */}
        <div
          className="font-heading text-8xl md:text-[10rem] text-white tracking-widest leading-none select-none"
          style={{ animation: "glitch 4s infinite" }}
        >
          GEM<span className="text-gold">GUARDS</span>
        </div>

        {/* Tagline */}
        <p className="section-label tracking-[0.4em] opacity-60">
          INITIALIZING SECURITY SYSTEMS
        </p>

        {/* Progress bar */}
        <div className="flex items-center gap-4 w-72">
          <div className="flex-1 h-px bg-white/10 relative overflow-hidden">
            <div
              ref={barRef}
              className="absolute inset-y-0 left-0 bg-gold transition-none"
              style={{ width: `${count}%` }}
            />
          </div>
          <span className="font-mono text-gold text-sm tabular-nums w-10 text-right">
            {String(count).padStart(3, "0")}
          </span>
        </div>

        {/* Status text */}
        <div className="section-label tracking-[0.2em] opacity-40 text-[0.6rem]">
          ELITE SECURITY SOLUTIONS • PROTECTION BEYOND PRESENCE
        </div>
      </div>

      {/* Bottom coordinates */}
      <div className="absolute bottom-8 left-8 font-mono text-[0.6rem] text-white/20">
        24.453782°N, 54.377343°E
      </div>
      <div className="absolute bottom-8 right-8 font-mono text-[0.6rem] text-white/20">
        SYS: ARMED
      </div>
    </div>
  );
}
