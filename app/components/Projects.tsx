import { projects } from "../../data/data"

export default function Projects() {
  return (
    <section id="projects" className="bg-[#0d0d14] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span className="text-[#c8a96e] font-mono text-xs tracking-[0.4em] uppercase">
            03 / Projects
          </span>
          <div className="flex-1 h-px bg-[#c8a96e]/20" />
        </div>

        <h2 className="font-display text-4xl md:text-5xl font-black text-white uppercase leading-tight mb-14">
          What I've <span className="text-[#c8a96e]">Built</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div
              key={i}
              className="group relative bg-[#10101a] border border-[#ffffff]/5 hover:border-[#c8a96e]/30 overflow-hidden transition-all duration-500"
            >
              {/* Top accent bar */}
              <div className="h-px w-0 bg-[#c8a96e] group-hover:w-full transition-all duration-500" />

              <div className="p-8">
                {/* Project number */}
                <span className="text-[#c8a96e]/30 font-mono text-5xl font-black absolute top-6 right-8 select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <h3 className="text-white text-xl font-bold mb-3 group-hover:text-[#c8a96e] transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-[#7070888] text-sm leading-relaxed mb-6 text-[#808098]">
                  {project.description}
                </p>

                {/* Tech chips */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 bg-[#c8a96e]/8 border border-[#c8a96e]/20 text-[#c8a96e] text-[10px] font-mono tracking-widest uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-mono text-[#c8a96e] tracking-widest uppercase hover:gap-4 transition-all duration-300"
                  >
                    View Project <span>→</span>
                  </a>
                )}
              </div>
            </div>
          ))}

          {/* Coming Soon card */}
          <div className="border border-dashed border-[#c8a96e]/20 p-8 flex items-center justify-center">
            <p className="text-[#404050] font-mono text-xs tracking-widest uppercase text-center">
              More Projects <br />
              <span className="text-[#c8a96e]/50">Coming Soon</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}