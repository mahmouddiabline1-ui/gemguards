"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Lang } from "@/lib/translations";

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { tr, lang, setLang, isRTL } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { yPercent: -100, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 2.8 }
    );
  }, []);

  const toggleLang = () => setLang(lang === "en" ? "ar" : "en" as Lang);

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-8 py-5 transition-all duration-500 ${
        scrolled ? "bg-black/80 backdrop-blur-md border-b border-white/5" : ""
      }`}
      style={{ opacity: 0 }}
    >
      {/* Logo — always LTR, always English */}
      <a href="#" className="flex items-center gap-2.5 flex-shrink-0" data-cursor dir="ltr">
        <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/15 flex-shrink-0">
          <Image src="/logo.jpg" alt="GemGuards" fill sizes="40px" style={{ objectFit: "cover" }} priority />
        </div>
        <span className="font-heading text-2xl text-white tracking-widest">
          GEM<span className="text-gold">GUARDS</span>
        </span>
      </a>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-10">
        {tr.nav.links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className={`section-label hover:text-gold transition-colors duration-300 ${isRTL ? "font-cairo-nav" : ""}`}
            style={isRTL ? { fontFamily: "var(--font-cairo)", fontWeight: 600, fontSize: "0.7rem" } : {}}
            data-cursor
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* Right cluster */}
      <div className="hidden md:flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span
            className="w-1.5 h-1.5 rounded-full bg-gold"
            style={{ animation: "blink 1.5s step-end infinite" }}
          />
          <span className="font-mono text-[0.6rem] text-white/40">{tr.nav.status}</span>
        </div>

        {/* Language toggle */}
        <button
          onClick={toggleLang}
          className="font-mono text-[0.65rem] text-white/50 border border-white/15 px-3 py-1.5 hover:border-gold hover:text-gold transition-colors duration-300"
          data-cursor
          dir="ltr"
        >
          {lang === "en" ? "عر" : "EN"}
        </button>

        <a
          href="#contact"
          className="section-label border border-gold/40 px-5 py-2 hover:border-gold hover:text-gold transition-colors duration-300"
          style={isRTL ? { fontFamily: "var(--font-cairo)", fontWeight: 600, fontSize: "0.7rem" } : {}}
          data-cursor
        >
          {tr.nav.cta}
        </a>
      </div>

      {/* Mobile menu toggle */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-2"
        onClick={() => setOpen(!open)}
        data-cursor
      >
        <span className={`w-6 h-px bg-white transition-transform duration-300 ${open ? "translate-y-2 rotate-45" : ""}`} />
        <span className={`w-6 h-px bg-white transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
        <span className={`w-6 h-px bg-white transition-transform duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`} />
      </button>

      {/* Mobile menu */}
      {open && (
        <div className="absolute top-full left-0 right-0 bg-black/95 border-t border-white/5 flex flex-col p-8 gap-6 md:hidden">
          {tr.nav.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-heading text-3xl text-white hover:text-gold transition-colors"
              style={isRTL ? { fontFamily: "var(--font-cairo)", fontWeight: 700 } : {}}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={toggleLang}
            className="font-mono text-sm text-white/50 border border-white/15 px-4 py-2 self-start hover:border-gold hover:text-gold transition-colors"
            dir="ltr"
          >
            {lang === "en" ? "عربي" : "English"}
          </button>
        </div>
      )}
    </nav>
  );
}
