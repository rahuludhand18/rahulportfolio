const About = () => {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-6 p-8 md:p-12 rounded-3xl bg-card/30 backdrop-blur-lg border border-border/30 hover:border-primary/50 transition-all duration-500">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-blue-500 flex items-center justify-center">
              <span className="text-2xl">🧠</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
              About Me
            </h2>
          </div>
          <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
            I'm an AI/ML Engineer with a passion for creating empathetic, explainable artificial intelligence.
            My work focuses on bridging the gap between complex machine learning models and human understanding,
            ensuring that AI systems are not only powerful but also transparent and aligned with human values.
            Through Lovable AI, I explore the intersection of curiosity, creativity, and cutting-edge technology
            to build solutions that truly serve humanity.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
