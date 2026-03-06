"use client";
import { useState } from "react";
import { personalInfo } from "../../data/data";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.subject || !form.message) {
      setStatus("error");
      setErrorMsg("Please fill in all fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");

      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to send. Try again."
      );
    }
  };

  const inputClass =
    "w-full bg-[#10101a] border border-[#ffffff]/8 text-white text-sm font-mono px-4 py-3 placeholder-[#404050] focus:outline-none focus:border-[#c8a96e]/50 focus:bg-[#13131f] transition-all duration-300";

  return (
    <section id="contact" className="bg-[#0a0a0f] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span className="text-[#c8a96e] font-mono text-xs tracking-[0.4em] uppercase">
            05 / Contact
          </span>
          <div className="flex-1 h-px bg-[#c8a96e]/20" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* ── Left: Info ── */}
          <div>
            <h2 className="font-display text-4xl md:text-6xl font-black text-white uppercase leading-tight mb-6">
              Let's <span className="text-[#c8a96e]">Connect</span>
            </h2>
            <p className="text-[#9090a8] leading-relaxed mb-10">
              I'm actively seeking internships and entry-level opportunities.
              Whether you have a role in mind or just want to say hello — my
              inbox is always open.
            </p>

            <div className="space-y-5">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-10 h-10 border border-[#c8a96e]/30 flex items-center justify-center text-[#c8a96e] group-hover:bg-[#c8a96e]/10 transition-all duration-300">
                  ✉
                </div>
                <div>
                  <p className="text-[10px] font-mono tracking-widest text-[#505060] uppercase mb-0.5">
                    Email
                  </p>
                  <p className="text-white text-sm group-hover:text-[#c8a96e] transition-colors duration-300">
                    {personalInfo.email}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-10 h-10 border border-[#c8a96e]/30 flex items-center justify-center text-[#c8a96e] group-hover:bg-[#c8a96e]/10 transition-all duration-300">
                  ☎
                </div>
                <div>
                  <p className="text-[10px] font-mono tracking-widest text-[#505060] uppercase mb-0.5">
                    Phone
                  </p>
                  <p className="text-white text-sm group-hover:text-[#c8a96e] transition-colors duration-300">
                    {personalInfo.phone}
                  </p>
                </div>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-10 h-10 border border-[#c8a96e]/30 flex items-center justify-center text-[#c8a96e] group-hover:bg-[#c8a96e]/10 transition-all duration-300">
                  in
                </div>
                <div>
                  <p className="text-[10px] font-mono tracking-widest text-[#505060] uppercase mb-0.5">
                    LinkedIn
                  </p>
                  <p className="text-white text-sm group-hover:text-[#c8a96e] transition-colors duration-300">
                    debashreta-bose
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-[#c8a96e]/30 flex items-center justify-center text-[#c8a96e]">
                  📍
                </div>
                <div>
                  <p className="text-[10px] font-mono tracking-widest text-[#505060] uppercase mb-0.5">
                    Location
                  </p>
                  <p className="text-white text-sm">{personalInfo.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right: Form ── */}
          <div className="relative p-8 md:p-10 border border-[#c8a96e]/20 bg-[#10101a]">
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#c8a96e]" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#c8a96e]" />

            <p className="text-[10px] font-mono tracking-[0.4em] text-[#c8a96e] uppercase mb-2">
              Send a Message
            </p>
            <h3 className="text-white text-xl font-bold mb-7">
              Drop me a line
            </h3>

            {/* ── Success State ── */}
            {status === "success" ? (
              <div className="py-12 text-center">
                <div className="w-14 h-14 border-2 border-[#c8a96e] flex items-center justify-center mx-auto mb-5 text-2xl text-[#c8a96e]">
                  ✓
                </div>
                <p className="text-white font-semibold mb-2">Message Sent!</p>
                <p className="text-[#808098] text-sm">
                  Thanks for reaching out. I'll get back to you soon.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 text-xs font-mono tracking-widest text-[#c8a96e] uppercase hover:underline"
                >
                  Send another →
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Name + Email */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono tracking-widest text-[#505060] uppercase mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jane Smith"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono tracking-widest text-[#505060] uppercase mb-1.5">
                      Your Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="jane@company.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-[10px] font-mono tracking-widest text-[#505060] uppercase mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Internship / Collaboration / Hello"
                    className={inputClass}
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[10px] font-mono tracking-widest text-[#505060] uppercase mb-1.5">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Hi Debashreta, I'd love to discuss..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Error */}
                {status === "error" && (
                  <div className="flex items-center gap-2 text-red-400 text-xs font-mono py-2 px-3 bg-red-400/8 border border-red-400/20">
                    <span>⚠</span> {errorMsg}
                  </div>
                )}

                {/* Submit */}
                <button
                  onClick={handleSubmit}
                  disabled={status === "loading"}
                  className={`w-full flex items-center justify-center gap-2 px-6 py-4 text-xs font-mono font-bold tracking-widest uppercase transition-all duration-300 ${
                    status === "loading"
                      ? "bg-[#c8a96e]/50 text-[#0a0a0f]/50 cursor-not-allowed"
                      : "bg-[#c8a96e] text-[#0a0a0f] hover:bg-[#e0c080]"
                  }`}
                >
                  {status === "loading" ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-[#0a0a0f]/30 border-t-[#0a0a0f] rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send Message →"
                  )}
                </button>

                <p className="text-[10px] font-mono text-[#404050] text-center pt-1">
                  Your message lands directly in my inbox
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}