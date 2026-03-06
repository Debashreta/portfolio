import { personalInfo, education, hobbies } from "../../data/data"

export default function About() {
  return (
    <section id="about" className="bg-[#0d0d14] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span className="text-[#c8a96e] font-mono text-xs tracking-[0.4em] uppercase">
            01 / About
          </span>
          <div className="flex-1 h-px bg-[#c8a96e]/20" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left – Bio */}
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-black text-white uppercase leading-tight mb-8">
              Who I <span className="text-[#c8a96e]">Am</span>
            </h2>
            <p className="text-[#9090a8] leading-relaxed text-base mb-8 font-light">
              {personalInfo.summary}
            </p>
            <p className="text-[#9090a8] leading-relaxed text-base font-light">
              Currently pursuing my <span className="text-[#c8a96e]">MCA in Gen AI</span> at SRM IST,
              I'm passionate about blending creativity with code — from building web applications to
              exploring generative AI. Based in <span className="text-white">Kolkata, India</span>.
            </p>

            {/* Hobbies */}
            <div className="mt-10">
              <p className="text-xs font-mono tracking-widest text-[#505060] uppercase mb-4">
                Beyond the screen
              </p>
              <div className="flex flex-wrap gap-3">
                {hobbies.map((h) => (
                  <span
                    key={h.label}
                    className="flex items-center gap-2 px-3 py-1.5 bg-[#c8a96e]/8 border border-[#c8a96e]/20 text-[#b0b0c0] text-xs font-mono"
                  >
                    {h.icon} {h.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right – Education Timeline */}
          <div>
            <h3 className="text-xs font-mono tracking-[0.4em] text-[#505060] uppercase mb-8">
              Education
            </h3>
            <div className="relative pl-6 border-l border-[#c8a96e]/20 space-y-8">
              {education.map((edu, i) => (
                <div key={i} className="relative group">
                  {/* Dot */}
                  <div className="absolute -left-[25px] top-1 w-3 h-3 rounded-full border border-[#c8a96e] bg-[#0d0d14] group-hover:bg-[#c8a96e] transition-colors duration-300" />

                  <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                    <h4 className="text-white font-semibold text-sm">{edu.degree}</h4>
                    <span className="text-[10px] font-mono text-[#505060] tracking-widest">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-[#c8a96e] text-xs font-mono mb-1">{edu.institution}</p>
                  <div className="flex items-center gap-3">
                    {edu.score && (
                      <span className="text-xs text-[#9090a8]">Score: {edu.score}</span>
                    )}
                    <span
                      className={`text-[10px] px-2 py-0.5 font-mono tracking-wider ${
                        edu.status === "Ongoing"
                          ? "bg-emerald-400/10 text-emerald-400 border border-emerald-400/30"
                          : "bg-[#c8a96e]/10 text-[#c8a96e] border border-[#c8a96e]/20"
                      }`}
                    >
                      {edu.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}