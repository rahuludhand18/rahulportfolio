import { useState, useEffect } from "react";
import { Clock } from "lucide-react";

const Footer = () => {
  const [currentDateTime, setCurrentDateTime] = useState<string>("");

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      // Format: Day, DD Mon YYYY • HH:MM:SS AM/PM
      const options: Intl.DateTimeFormatOptions = {
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      setCurrentDateTime(new Intl.DateTimeFormat("en-US", options).format(now));
    };

    updateDateTime();
    const timer = setInterval(updateDateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-6 px-4 md:px-8 border-t border-white/10 bg-[#060709]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs md:text-sm text-zinc-400 font-mono">
        {/* Left Bottom: Present Year & Name */}
        <div className="flex items-center gap-2">
          <span>© {currentYear}</span>
          <span className="text-white font-semibold">Rahul R Udhand</span>
        </div>

        {/* Right Bottom: Live Date, Day & Time */}
        <div className="flex items-center gap-2 bg-zinc-900/90 border border-zinc-800 px-3.5 py-1.5 rounded-full text-zinc-300 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <Clock className="w-3.5 h-3.5 text-zinc-400" />
          <span>{currentDateTime || "Syncing satellite time..."}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
