import { useEffect, useState } from "react";
import avatar from "@/assets/avatar.png";

const Hero = () => {
  const [showName, setShowName] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowName(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-[#120e20] to-[#1a0f3c] -z-10" />
      
      {/* Animated grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8b5cf620_1px,transparent_1px),linear-gradient(to_bottom,#8b5cf620_1px,transparent_1px)] bg-[size:4rem_4rem] -z-10" />

      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Tagline with typewriter effect */}
        <div className="relative inline-block">
          <p className="text-lg md:text-xl text-muted-foreground font-mono">
            <span className="relative inline-block overflow-hidden">
              <span className="inline-block">hello(): I'm</span>
              <span className="absolute top-0 right-0 w-full h-full bg-background border-r-2 border-primary animate-typewriter" />
            </span>
          </p>
        </div>

        {/* Transparent portrait cutout with a soft violet halo */}
        <div className="relative mx-auto w-64 aspect-[2/3] animate-float md:w-80">
          <div aria-hidden="true" className="avatar-halo" />
          <img
            src={avatar}
            alt="Rahul R Udhand"
            className="avatar-cutout relative z-10 h-full w-full object-contain"
          />
        </div>

        {/* Name with RGB changing lights */}
        {showName && (
          <div className="space-y-4 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold hero-name">
              Rahul R Udhand
            </h1>
            <p className="text-xl md:text-2xl text-foreground/80 italic">
              "Bridging Human Curiosity and Machine Intelligence"
            </p>
          </div>
        )}

        {/* Quote */}
        <div className="mt-8 p-6 rounded-2xl bg-card/50 backdrop-blur-lg border border-border/50">
          <p className="text-lg md:text-xl text-muted-foreground font-light">
            "Lovable AI — Where empathy meets intelligence."
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
