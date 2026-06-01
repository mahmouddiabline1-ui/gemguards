"use client";

import { useEffect } from "react";
import { gsap } from "gsap";

export default function ScrollFX() {
  useEffect(() => {
    let lastY = window.scrollY;
    let velocity = 0;
    let ticking = false;
    let resetTimer: ReturnType<typeof setTimeout>;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        const newY = window.scrollY;
        velocity = Math.abs(newY - lastY);
        lastY = newY;

        // Clamp 0→1 based on velocity
        const intensity = Math.min(velocity / 60, 1);
        document.documentElement.style.setProperty("--ca", `${intensity}`);

        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          document.documentElement.style.setProperty("--ca", "0");
        }, 80);

        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(resetTimer);
    };
  }, []);

  return (
    // SVG filter for chromatic aberration — applied via CSS var
    <svg
      style={{ position: "fixed", width: 0, height: 0, overflow: "hidden" }}
      aria-hidden="true"
    >
      <defs>
        <filter id="ca-filter" x="-5%" y="-5%" width="110%" height="110%">
          <feImage
            xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
            result="bg"
          />
          <feComponentTransfer in="SourceGraphic" result="r">
            <feFuncR type="linear" slope="1" />
            <feFuncG type="linear" slope="0" />
            <feFuncB type="linear" slope="0" />
          </feComponentTransfer>
          <feOffset in="r" dx="calc(var(--ca, 0) * 4)" dy="0" result="r-off" />
          <feComponentTransfer in="SourceGraphic" result="b">
            <feFuncR type="linear" slope="0" />
            <feFuncG type="linear" slope="0" />
            <feFuncB type="linear" slope="1" />
          </feComponentTransfer>
          <feOffset in="b" dx="calc(var(--ca, 0) * -4)" dy="0" result="b-off" />
          <feBlend in="r-off" in2="SourceGraphic" mode="screen" result="rb" />
          <feBlend in="rb" in2="b-off" mode="screen" />
        </filter>
      </defs>
    </svg>
  );
}
