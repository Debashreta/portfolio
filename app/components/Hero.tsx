"use client";
import { personalInfo } from "../../data/data"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0f]">
      {/* Ambient background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#c8a96e 1px, transparent 1px), linear-gradient(90deg, #c8a96e 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Glowing orb */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#c8a96e]/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#c8a96e]/30 text-[#c8a96e] text-xs font-mono tracking-widest uppercase mb-10 animate-fade-in">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Open to Opportunities
        </div>

        {/* Name */}
        <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tight text-white leading-none mb-6">
          <span className="block">Debashreta</span>
          <span className="block text-transparent [-webkit-text-stroke:2px_#c8a96e]">
            Bose
          </span>
        </h1>

        {/* Tagline */}
        <p className="font-mono text-sm md:text-base text-[#808090] tracking-[0.3em] uppercase mb-12 max-w-xl mx-auto">
          MCA Gen AI &nbsp;·&nbsp; Full-Stack Developer &nbsp;·&nbsp; Creative Coder
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#projects"
            className="px-8 py-3.5 bg-[#c8a96e] text-[#0a0a0f] text-xs font-mono font-bold tracking-widest uppercase hover:bg-[#e0c080] transition-all duration-300"
          >
            View Projects
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="px-8 py-3.5 border border-[#c8a96e]/50 text-[#c8a96e] text-xs font-mono tracking-widest uppercase hover:bg-[#c8a96e]/10 transition-all duration-300"
          >
            Get In Touch
          </a>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#404050]">
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-[#c8a96e]/50 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}