import { skills } from "../../data/data"

const SkillPill = ({ label }: { label: string }) => (
  <span className="inline-flex items-center px-4 py-2 bg-[#13131e] border border-[#c8a96e]/20 text-[#c8a96e] text-xs font-mono tracking-wider hover:border-[#c8a96e]/60 hover:bg-[#c8a96e]/8 transition-all duration-300 cursor-default">
    {label}
  </span>
);

const SkillGroup = ({
  title,
  items,
  accent,
}: {
  title: string;
  items: string[];
  accent: string;
}) => (
  <div className="p-8 bg-[#10101a] border border-[#ffffff]/5 hover:border-[#c8a96e]/20 transition-all duration-300">
    <p className={`text-xs font-mono tracking-[0.4em] uppercase mb-6 ${accent}`}>{title}</p>
    <div className="flex flex-wrap gap-3">
      {items.map((s) => (
        <SkillPill key={s} label={s} />
      ))}
    </div>
  </div>
);

export default function Skills() {
  return (
    <section id="skills" className="bg-[#0a0a0f] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span className="text-[#c8a96e] font-mono text-xs tracking-[0.4em] uppercase">
            02 / Skills
          </span>
          <div className="flex-1 h-px bg-[#c8a96e]/20" />
        </div>

        <h2 className="font-display text-4xl md:text-5xl font-black text-white uppercase leading-tight mb-12">
          Tech <span className="text-[#c8a96e]">Stack</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#c8a96e]/10">
          <SkillGroup
            title="Languages"
            items={skills.languages}
            accent="text-[#c8a96e]"
          />
          <SkillGroup
            title="Web"
            items={skills.web}
            accent="text-sky-400"
          />
          <SkillGroup
            title="Tools"
            items={skills.tools}
            accent="text-violet-400"
          />
          <SkillGroup
            title="Currently Learning"
            items={skills.learning}
            accent="text-emerald-400"
          />
        </div>
      </div>
    </section>
  );
}