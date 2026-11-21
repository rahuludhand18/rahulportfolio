import { useEffect, useState } from "react";
import { FileDown, Sparkles, RefreshCw, Terminal } from "lucide-react";
import avatar from "@/assets/avatar.png";
import profilePhoto from "@/assets/profile.png";

const Hero = () => {
  const [showName, setShowName] = useState(false);
  const [showRealPhoto, setShowRealPhoto] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowName(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleAvatarClick = () => {
    setIsFlipping(true);
    setShowRealPhoto((prev) => !prev);
    setTimeout(() => setIsFlipping(false), 500);
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-24 relative overflow-hidden">
      {/* Tactical Batman grid and subtle cold vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(30,41,59,0.15)_0%,transparent_70%)] pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Monospace Code prompt */}
        <div className="relative inline-block">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-900/80 border border-zinc-800 text-xs font-mono text-zinc-400">
            <Terminal className="w-3.5 h-3.5 text-zinc-400" />
            <span className="relative inline-block overflow-hidden">
              <span>root@bat-terminal:~$ identity.init()</span>
            </span>
          </div>
        </div>

        {/* Interactive Avatar Container: Click to Flip between Avatar and Real Photo */}
        <div className="relative mx-auto flex flex-col items-center">
          {/* Clickable Portrait Frame */}
          <div
            onClick={handleAvatarClick}
            title={`Click to view ${showRealPhoto ? "Avatar" : "Real Photo"}`}
            className="relative cursor-pointer group w-64 aspect-[2/3] md:w-80 select-none"
          >
            {/* Stealth Halo */}
            <div aria-hidden="true" className="avatar-halo group-hover:scale-105 transition-transform duration-500" />

            {/* Flipped Card Container */}
            <div
              className={`relative z-10 w-full h-full transition-transform duration-500 ${isFlipping ? "scale-95" : "scale-100"
                }`}
            >
              {showRealPhoto ? (
                /* Real Photo with Batman Tactical Frame */
                <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-zinc-700/80 shadow-[0_0_40px_rgba(0,0,0,0.95)] bg-[#0b0d12] animate-fade-in flex items-center justify-center">
                  <img
                    src={profilePhoto}
                    alt="Rahul R Udhand (Real Photo)"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] font-mono uppercase tracking-wider text-zinc-300 bg-black/75 px-3 py-1 rounded-full border border-zinc-700/80 backdrop-blur-md">
                    Real Photo (Click to flip)
                  </span>
                </div>
              ) : (
                /* Cartoon Avatar with Subtle Stealth Animation */
                <div className="relative w-full h-full animate-float">
                  <img
                    src={avatar}
                    alt="Rahul R Udhand (Avatar)"
                    className="avatar-cutout h-full w-full object-contain"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Interactive Flip Button */}
          <div className="mt-4 z-20">
            <button
              onClick={handleAvatarClick}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono font-medium bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700/80 hover:border-zinc-500 text-zinc-300 transition-all shadow-[0_0_15px_rgba(0,0,0,0.6)] hover:scale-105 active:scale-95"
            >
              <RefreshCw className="w-3.5 h-3.5 text-zinc-400" />
              <span>Click to view {showRealPhoto ? "Avatar" : "Real Photo"}</span>
            </button>
          </div>
        </div>

        {/* Center Name with Requested Dynamic RGB changing colors */}
        {showName && (
          <div className="space-y-4 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight hero-name">
              Rahul R Udhand
            </h1>
            <p className="text-xl md:text-2xl text-zinc-300 italic font-medium tracking-wide">
              "Shadow-Grade Architecture. Arc-Powered Machine Intelligence"
            </p>
          </div>
        )}

        {/* Professional Summary / Tactical Headline Card */}
        <div className="mt-8 p-6 rounded-2xl bg-[#0d0f14]/85 backdrop-blur-xl border border-white/10 shadow-[0_0_35px_rgba(0,0,0,0.8)]">
          <p className="text-base md:text-lg text-zinc-200 font-medium tracking-wide">
            Artificial Intelligence & Backend Developer • Generative AI, RAG Pipelines & Scalable Architecture
          </p>
          <p className="text-xs md:text-sm text-zinc-400 font-mono mt-2 uppercase tracking-wider">
            Bangalore, Karnataka • Atria Institute of Technology
          </p>
        </div>

        {/* Tactical Batman Call to Actions: Download Resume & Contact */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href="/Rahul_R_Udhand_Resume.pdf"
            download="Rahul_R_Udhand_Resume.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-mono font-semibold text-sm bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700/80 hover:border-zinc-500 shadow-[0_0_25px_rgba(0,0,0,0.8)] transition-all hover:scale-105 active:scale-95 group"
          >
            <FileDown className="w-4 h-4 text-zinc-300 transition-transform group-hover:-translate-y-0.5" />
            <span>Download Resume</span>
          </a>

          <button
            onClick={() => {
              const elem = document.getElementById("contact");
              elem?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-mono font-medium text-sm bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-zinc-600 text-zinc-300 transition-all hover:scale-105 active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-zinc-400" />
            <span>Get in Touch</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
