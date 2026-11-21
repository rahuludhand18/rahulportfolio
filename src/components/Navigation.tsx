import { useState, useEffect } from "react";
import { ArrowUp, FileDown } from "lucide-react";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navItems = [
    { name: "About", id: "about" },
    { name: "Experience", id: "experience" },
    { name: "Tech", id: "tech" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <>
      {/* Batman Tactical Sticky Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#060709]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_25px_rgba(0,0,0,0.8)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={scrollToTop}
              className="text-lg md:text-xl font-extrabold tracking-wider text-white hover:text-zinc-300 transition-colors uppercase font-mono flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-sm bg-zinc-400 inline-block" />
              <span>Rahul R Udhand</span>
            </button>

            <div className="flex items-center gap-4">
              <div className="hidden md:flex gap-6 items-center">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="text-zinc-400 hover:text-white transition-colors font-mono uppercase text-xs tracking-wider"
                  >
                    {item.name}
                  </button>
                ))}
              </div>

              <a
                href="/Rahul_R_Udhand_Resume.pdf"
                download="Rahul_R_Udhand_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700/80 hover:border-zinc-500 text-zinc-200 transition-all shadow-[0_0_15px_rgba(0,0,0,0.6)] hover:scale-105 active:scale-95"
              >
                <FileDown className="w-3.5 h-3.5 text-zinc-300" />
                <span>Resume</span>
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed right-6 bottom-24 z-50 group"
          aria-label="Back to top"
        >
          <div className="flex flex-col items-center gap-2 p-3 rounded-xl bg-zinc-900/90 backdrop-blur-xl border border-white/10 hover:border-zinc-500 transition-all duration-300 hover:scale-110 shadow-[0_0_20px_rgba(0,0,0,0.8)]">
            <ArrowUp className="w-4 h-4 text-zinc-300 group-hover:-translate-y-0.5 transition-transform" />
            <span className="text-[10px] font-mono tracking-widest text-zinc-400">
              TOP
            </span>
          </div>
        </button>
      )}
    </>
  );
};

export default Navigation;
