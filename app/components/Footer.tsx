import { personalInfo, navLinks } from "../../data/data"

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#07070d] border-t border-[#c8a96e]/10 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Name */}
          <div>
            <p className="font-display text-xl font-black text-white uppercase tracking-widest">
              Debashreta <span className="text-[#c8a96e]">Bose</span>
            </p>
            <p className="text-[#404050] text-xs font-mono tracking-widest mt-1">
              MCA Gen AI · Kolkata, India
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap gap-6 justify-center">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[10px] font-mono tracking-[0.3em] text-[#505060] uppercase hover:text-[#c8a96e] transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social */}
          <div className="flex items-center gap-4">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 border border-[#c8a96e]/20 flex items-center justify-center text-[#c8a96e] text-xs font-mono hover:bg-[#c8a96e]/10 hover:border-[#c8a96e]/50 transition-all duration-300"
            >
              in
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="w-9 h-9 border border-[#c8a96e]/20 flex items-center justify-center text-[#c8a96e] text-xs hover:bg-[#c8a96e]/10 hover:border-[#c8a96e]/50 transition-all duration-300"
            >
              ✉
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-[#c8a96e]/10 my-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[#303040] text-[10px] font-mono tracking-widest">
          <p>© {year} Debashreta Bose. All rights reserved.</p>
          <p>Built with Next.js · Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}