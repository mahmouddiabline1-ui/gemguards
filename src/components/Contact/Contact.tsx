"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const { tr, headingClass, isRTL } = useLanguage();
  const ct = tr.contact;

  const sectionRef = useRef<HTMLElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      if (!section) return;

      gsap.set(section, { scaleY: 0.005, transformOrigin: "center center" });

      ScrollTrigger.create({
        trigger: section,
        start: "top 80%",
        once: true,
        onEnter: () => {
          gsap
            .timeline()
            .to(section, { scaleY: 1, duration: 0.5, ease: "power4.out" })
            .fromTo(titleRef.current, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 0.2)
            .fromTo(terminalRef.current, { opacity: 0, y: 38 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, 0.35);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    gsap.to(terminalRef.current, {
      scale: 0.99, duration: 0.1, yoyo: true, repeat: 1,
      onComplete: () => setSent(true),
    });
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-32 px-6 bg-black overflow-hidden"
      style={{ willChange: "transform" }}
    >
      <div className="absolute inset-0 opacity-10">
        <Image src="/images/contact_bg.png" alt="" fill style={{ objectFit: "cover" }} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <div className={`grid lg:grid-cols-2 gap-20 ${isRTL ? "lg:grid-flow-dense" : ""}`}>
          {/* Title side */}
          <div ref={titleRef} className={`opacity-0 ${isRTL ? "text-right lg:col-start-2" : ""}`}>
            <p
              className="section-label mb-6"
              style={isRTL ? { fontFamily: "var(--font-cairo)", fontSize: "0.65rem" } : {}}
            >
              — {ct.label} —
            </p>
            <h2
              className={`${headingClass} text-white leading-none mb-8`}
              style={{ fontSize: isRTL ? "clamp(3rem,8vw,7rem)" : "clamp(3rem,9vw,7rem)" }}
            >
              {ct.headline1}<br />
              <span className="text-gold">{ct.headline2}</span>
            </h2>
            <p
              className="text-white/50 text-sm leading-relaxed max-w-xs mb-12"
              style={isRTL ? { fontFamily: "var(--font-cairo)", lineHeight: 1.8, maxWidth: "100%" } : {}}
            >
              {ct.desc}
            </p>

            <div className="space-y-4">
              {ct.info.map((item) => (
                <div key={item.label} className={`flex items-center gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <span
                    className="section-label w-24"
                    style={isRTL ? { fontFamily: "var(--font-cairo)", fontSize: "0.6rem", width: "auto", minWidth: "5rem" } : {}}
                  >
                    {item.label}
                  </span>
                  <span className="w-px h-4 bg-gold/30" />
                  <span className="text-white/60 text-sm font-mono" dir="ltr">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Terminal side */}
          <div
            ref={terminalRef}
            className={`relative border border-white/10 bg-black/80 opacity-0 ${isRTL ? "lg:col-start-1" : ""}`}
          >
            <div className="flex items-center gap-3 px-5 py-3 border-b border-white/10 bg-white/[0.02]" dir="ltr">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-gold/60" />
              </div>
              <span className="font-mono text-[0.65rem] text-white/30 ml-2">{ct.terminalTitle}</span>
              <span className="ml-auto font-mono text-[0.6rem] text-gold/60" style={{ animation: "blink 1.5s step-end infinite" }}>●</span>
            </div>

            {sent ? (
              <div className="p-10 flex flex-col items-start gap-4" dir="ltr">
                {ct.successLines.map((line, i) => (
                  <p key={i} className={`font-mono text-sm ${i === 0 ? "text-gold" : "text-white/40 text-xs"}`}>{line}</p>
                ))}
                <p className="font-mono text-white/20 text-xs mt-4">
                  {`> `}<span style={{ animation: "blink 1s step-end infinite" }}>_</span>
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={`p-8 space-y-6 ${isRTL ? "text-right" : ""}`}>
                <div className="flex items-center gap-2 font-mono text-xs text-white/30 mb-6" dir="ltr">
                  <span className="text-gold">root@gemguards:~$</span>
                  <span>initiate_secure_contact.sh</span>
                  <span style={{ animation: "blink 1s step-end infinite" }}>_</span>
                </div>

                {ct.fields.map((field) => (
                  <div key={field.id} className="space-y-2">
                    <label
                      className="section-label text-[0.6rem]"
                      style={isRTL ? { fontFamily: "var(--font-cairo)", fontSize: "0.65rem" } : {}}
                    >
                      {field.label}
                    </label>
                    <div className={`relative flex items-center ${isRTL ? "flex-row-reverse" : ""}`}>
                      <span className={`font-mono text-gold/60 text-sm ${isRTL ? "ml-3" : "mr-3"}`}>{">"}</span>
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        required
                        dir={isRTL ? "rtl" : "ltr"}
                        value={formData[field.id] || ""}
                        onChange={(e) => setFormData((p) => ({ ...p, [field.id]: e.target.value }))}
                        className="w-full bg-transparent border-b border-white/10 focus:border-gold/60 outline-none font-mono text-sm text-white/80 placeholder-white/20 py-2 transition-colors duration-300"
                        style={isRTL ? { fontFamily: "var(--font-cairo)", fontSize: "0.85rem" } : {}}
                        data-cursor
                      />
                    </div>
                  </div>
                ))}

                <textarea
                  placeholder={ct.textareaPlaceholder}
                  rows={3}
                  dir={isRTL ? "rtl" : "ltr"}
                  value={formData.message || ""}
                  onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                  className="w-full bg-transparent border-b border-white/10 focus:border-gold/60 outline-none font-mono text-sm text-white/80 placeholder-white/20 py-2 resize-none transition-colors duration-300"
                  style={isRTL ? { fontFamily: "var(--font-cairo)", fontSize: "0.85rem" } : {}}
                  data-cursor
                />

                <button
                  type="submit"
                  className="group w-full relative py-4 border border-gold text-gold overflow-hidden hover:text-black transition-colors duration-300"
                  style={isRTL
                    ? { fontFamily: "var(--font-cairo)", fontWeight: 700, fontSize: "1.1rem" }
                    : { fontFamily: "var(--font-bebas)", fontSize: "1.25rem", letterSpacing: "0.15em" }}
                  data-cursor
                >
                  <span className="relative z-10">{ct.submitBtn}</span>
                  <span className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                </button>
              </form>
            )}

            <div className="absolute top-14 right-0 w-3 h-3 border-t border-r border-gold/30 translate-x-px -translate-y-px" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-gold/30 -translate-x-px translate-y-px" />
          </div>
        </div>
      </div>
    </section>
  );
}
