import { Terminal, Shield } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-6 p-8 md:p-12 rounded-3xl bg-[#0d0f14]/85 backdrop-blur-xl border border-white/10 hover:border-zinc-700/70 transition-all duration-500 shadow-[0_0_40px_rgba(0,0,0,0.8)]">
          <div className="flex items-center gap-3.5 mb-6">
            <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-700/80 flex items-center justify-center text-zinc-200 shadow-md">
              <Shield className="w-6 h-6 text-zinc-300" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 block">
                DOSSIER // PROFILE
              </span>
              <h2 className="text-2xl md:text-4xl font-bold text-white tracking-tight">
                About Me
              </h2>
            </div>
          </div>
          <p className="text-base md:text-lg text-zinc-300 leading-relaxed font-normal">
            I'm an Artificial Intelligence and Backend Developer with hands-on experience in Python application development, backend engineering, and data processing. I specialize in Generative AI and Prompt Engineering, building intelligent systems using LangChain, Retrieval-Augmented Generation (RAG) pipelines, ChromaDB, and transformer-based embeddings. With a strong foundation in SQL, microservices, and semantic search, my focus is on engineering scalable, production-ready AI and backend systems that solve real-world problems.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
