import {
  Code2,
  Database,
  Brain,
  Server,
  GitBranch,
  Terminal,
} from "lucide-react";

interface SkillCategory {
  title: string;
  icon: typeof Code2;
  gradient: string;
  skills: string[];
}

const TechStack = () => {
  // Batman tactical styling: clean metallic gradients, strictly NO YELLOW
  const skillCategories: SkillCategory[] = [
    {
      title: "Generative AI & LLMs",
      icon: Brain,
      gradient: "from-zinc-800 to-slate-900",
      skills: [
        "LangChain",
        "RAG Pipelines",
        "ChromaDB",
        "Transformer Embeddings",
        "Prompt Engineering",
        "LLM Integration",
      ],
    },
    {
      title: "Backend Development",
      icon: Server,
      gradient: "from-slate-800 to-zinc-900",
      skills: [
        "Django",
        "Next.js",
        "Streamlit",
        "RESTful APIs",
        "Microservices",
      ],
    },
    {
      title: "Programming Languages",
      icon: Code2,
      gradient: "from-zinc-700 to-zinc-950",
      skills: ["Python", "SQL"],
    },
    {
      title: "Databases & Vector Stores",
      icon: Database,
      gradient: "from-zinc-800 to-zinc-950",
      skills: ["PostgreSQL", "ChromaDB"],
    },
    {
      title: "Version Control & Containers",
      icon: GitBranch,
      gradient: "from-slate-700 to-zinc-900",
      skills: ["GitHub", "Docker"],
    },
    {
      title: "Dev Tools & AI Copilots",
      icon: Terminal,
      gradient: "from-zinc-800 to-slate-950",
      skills: ["Claude Code", "Cursor", "Codex", "GitHub Copilot"],
    },
  ];

  return (
    <section id="tech" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold font-mono block mb-2">
            TECHNICAL ARSENAL // RESUME STACK
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-3">
            Technical Skills
          </h2>
          <p className="text-zinc-400 text-sm md:text-base font-mono">
            Core competencies & technologies engineered for production
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="group p-6 rounded-2xl bg-[#0d0f14]/85 backdrop-blur-xl border border-white/10 hover:border-zinc-600/70 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_35px_rgba(0,0,0,0.9)] flex flex-col"
            >
              <div className="flex items-center gap-3.5 mb-5">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.gradient} p-2.5 border border-zinc-700/60 group-hover:rotate-3 transition-transform duration-300 flex items-center justify-center flex-shrink-0 shadow-md`}
                >
                  <category.icon className="w-full h-full text-zinc-200" />
                </div>
                <h3 className="text-base font-bold text-white tracking-tight">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-mono px-3 py-1.5 rounded-lg bg-zinc-900/90 border border-zinc-800/80 text-zinc-300 hover:text-white hover:border-zinc-600 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
