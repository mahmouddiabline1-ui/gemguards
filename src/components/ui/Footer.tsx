"use client";

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/5 py-16 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="font-heading text-4xl text-white tracking-widest mb-4">
              GEM<span className="text-gold">GUARDS</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Elite security solutions for those who demand the highest standard of protection.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-3">
            <p className="section-label mb-6">QUICK LINKS</p>
            {["Services", "About Us", "Control Room", "Careers", "Contact"].map((l) => (
              <div key={l}>
                <a
                  href={`#${l.toLowerCase().replace(" ", "-")}`}
                  className="text-white/40 text-sm hover:text-gold transition-colors duration-300"
                  data-cursor
                >
                  {l}
                </a>
              </div>
            ))}
          </div>

          {/* Contact info */}
          <div className="space-y-4">
            <p className="section-label mb-6">REACH US</p>
            <p className="text-white/40 text-sm">+971 50 000 0000</p>
            <p className="text-white/40 text-sm">ops@gemguards.com</p>
            <p className="text-white/40 text-sm">Abu Dhabi, United Arab Emirates</p>
            <div className="flex items-center gap-2 mt-6">
              <span
                className="w-2 h-2 rounded-full bg-gold"
                style={{ animation: "pulse-ring 2s ease-out infinite" }}
              />
              <span className="font-mono text-[0.65rem] text-gold/60">OPERATIONS ACTIVE</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[0.6rem] text-white/20">
            © 2024 GemGuards Security LLC. All rights reserved.
          </p>
          <p className="font-mono text-[0.6rem] text-white/20">
            LICENSED · BONDED · INSURED
          </p>
        </div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-0 left-8 w-8 h-8 border-t border-l border-gold/10" />
      <div className="absolute top-0 right-8 w-8 h-8 border-t border-r border-gold/10" />
    </footer>
  );
}
