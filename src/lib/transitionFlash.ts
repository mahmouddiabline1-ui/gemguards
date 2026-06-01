import { gsap } from "gsap";

let flashEl: HTMLDivElement | null = null;

export function registerFlashEl(el: HTMLDivElement) {
  flashEl = el;
}

export function fireFlash(
  color: string = "#ffffff",
  peak: number = 0.85,
  dur: number = 0.28
) {
  if (!flashEl) return;
  document.documentElement.style.setProperty("--ca", "1");
  gsap
    .timeline()
    .set(flashEl, { background: color })
    .to(flashEl, { opacity: peak, duration: 0.05, ease: "none" })
    .to(flashEl, { opacity: 0, duration: dur, ease: "power2.out" })
    .call(
      () => document.documentElement.style.setProperty("--ca", "0"),
      [],
      0.08
    );
}
