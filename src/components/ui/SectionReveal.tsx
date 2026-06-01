"use client";

import { useEffect, useRef, ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "left" | "clip";
  overlap?: boolean;
}

export default function SectionReveal({
  children,
  className = "",
  direction = "clip",
  overlap = true,
}: SectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let from: gsap.TweenVars = {};
    let to: gsap.TweenVars = {};

    if (direction === "clip") {
      from = { y: 30, opacity: 0 };
      to   = { y: 0,  opacity: 1 };
    } else if (direction === "up") {
      from = { y: 40, opacity: 0 };
      to   = { y: 0,  opacity: 1 };
    } else if (direction === "left") {
      from = { x: -30, opacity: 0 };
      to   = { x: 0,   opacity: 1 };
    }

    gsap.fromTo(el, from, {
      ...to,
      duration: 0.6,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: overlap ? "top 85%" : "top 72%",
        toggleActions: "play none none none",
      },
    });
  }, [direction, overlap]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
