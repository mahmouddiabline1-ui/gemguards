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
      from = { clipPath: "inset(8% 2% 0% 2%)", opacity: 0, scale: 0.98 };
      to = { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 };
    } else if (direction === "up") {
      from = { y: 60, opacity: 0 };
      to = { y: 0, opacity: 1 };
    } else if (direction === "left") {
      from = { x: -40, opacity: 0 };
      to = { x: 0, opacity: 1 };
    }

    gsap.fromTo(el, from, {
      ...to,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: overlap ? "top 92%" : "top 80%",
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
