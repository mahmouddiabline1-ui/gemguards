"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot  = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // GSAP owns the transform — use xPercent/yPercent for centering
    // so it never conflicts with CSS transform
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

    let mouseX = 0, mouseY = 0;
    let ringX  = 0, ringY  = 0;
    let rafId  = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      gsap.to(dot, { x: mouseX, y: mouseY, duration: 0.08, ease: "none" });
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      gsap.set(ring, { x: ringX, y: ringY });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const onEnterLink = () => {
      gsap.to(ring, { scale: 2.2, borderColor: "rgba(201,168,76,1)", duration: 0.25 });
      gsap.to(dot,  { scale: 0,                                       duration: 0.25 });
    };
    const onLeaveLink = () => {
      gsap.to(ring, { scale: 1,   borderColor: "rgba(201,168,76,0.6)", duration: 0.25 });
      gsap.to(dot,  { scale: 1,                                        duration: 0.25 });
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    // Attach to interactive elements — refresh when DOM changes
    const attachListeners = () => {
      document.querySelectorAll("a, button, [data-cursor]").forEach((el) => {
        el.removeEventListener("mouseenter", onEnterLink);
        el.removeEventListener("mouseleave", onLeaveLink);
        el.addEventListener("mouseenter",   onEnterLink);
        el.addEventListener("mouseleave",   onLeaveLink);
      });
    };
    attachListeners();

    // Re-attach after hydration or dynamic content
    const observer = new MutationObserver(attachListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={dotRef}  className="cursor-dot"  />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
