import { useState } from "react";
import { Mail, Linkedin, Github, Phone, FileDown, Copy, Check, ExternalLink } from "lucide-react";

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const email = "rahulrudhand2003@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const socialLinks = [
    {
      name: "Phone",
      icon: Phone,
      link: "tel:+918748892197",
      display: "+91 8748892197",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      link: "https://www.linkedin.com/in/rahul-r-udhand-7342b9264/",
      display: "Rahul R Udhand",
    },
    {
      name: "GitHub",
      icon: Github,
      link: "https://github.com/rahuludhand18",
      display: "rahuludhand18",
    },
    {
      name: "Resume",
      icon: FileDown,
      link: "/Rahul_R_Udhand_Resume.pdf",
      display: "Download PDF",
      download: "Rahul_R_Udhand_Resume.pdf",
    },
  ];

  return (
    <section id="contact" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Main Sleek Tactical Armor Contact Card */}
        <div className="relative rounded-3xl bg-[#0d0f14]/90 border border-white/10 p-8 md:p-14 shadow-[0_0_50px_rgba(0,0,0,0.95)] backdrop-blur-xl overflow-hidden">
          {/* Batman subtle tactical carbon grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:2rem_2rem] -z-10" />

          {/* Section tag */}
          <div className="mb-4">
            <span className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold font-mono">
              DIRECT UPLINK // CONTACT
            </span>
          </div>

          {/* Headings */}
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight leading-snug mb-4">
            Bring me on board for Python, SQL, and Generative AI development — drop an email anytime.
          </h2>
          <p className="text-zinc-400 text-sm md:text-base mb-8 max-w-xl font-mono">
            Open to full-time roles and internships in AI, Python, and Backend Engineering..
          </p>

          {/* Email with Send & Copy Options */}
          <div className="mb-10">
            <a
              href={`mailto:${email}`}
              className="text-xl md:text-2xl font-bold text-white hover:text-zinc-300 transition-colors block mb-3 font-orbitron tracking-wide"
            >
              {email}
            </a>

            <div className="flex items-center gap-3 flex-wrap">
              {/* Send Email Action */}
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 text-xs font-orbitron font-bold uppercase tracking-wider text-white hover:text-zinc-200 bg-zinc-800 hover:bg-zinc-700 border border-zinc-600 hover:border-zinc-500 px-4 py-2 rounded-xl transition-all shadow-sm hover:scale-105 active:scale-95 group"
              >
                <Mail className="w-3.5 h-3.5 text-zinc-300 group-hover:text-white transition-colors" />
                <span>EMAIL</span>
              </a>

              {/* Copy Email Action */}
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 text-xs font-orbitron font-bold uppercase tracking-wider text-zinc-400 hover:text-white transition-colors px-4 py-2 rounded-xl border border-zinc-700 bg-zinc-900/90 hover:bg-zinc-800 hover:border-zinc-500 shadow-sm hover:scale-105 active:scale-95"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">COPIED!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>COPY EMAIL</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Direct Channels (Phone, LinkedIn, GitHub, Resume) */}
          <div className="pt-8 border-t border-white/10">
            <p className="text-xs font-orbitron font-bold uppercase tracking-[0.2em] text-zinc-400 mb-4">
              Direct Channels
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  download={item.download}
                  target={item.link.startsWith("http") ? "_blank" : undefined}
                  rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-600 transition-all hover:scale-[1.02] group shadow-sm"
                >
                  <div className="w-9 h-9 rounded-lg bg-black/60 border border-zinc-700/80 flex items-center justify-center text-zinc-300 group-hover:text-white group-hover:border-zinc-500 transition-all flex-shrink-0">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-zinc-400 font-mono font-medium">{item.name}</p>
                    <p className="text-xs font-semibold text-zinc-200 truncate group-hover:text-white transition-colors">
                      {item.display}
                    </p>
                  </div>
                  <ExternalLink className="w-3 h-3 text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
