import { Code2, Database, Brain, Server, Globe, GitBranch } from "lucide-react";

const TechStack = () => {
  const technologies = [
    { name: "Python", icon: Code2, color: "from-blue-400 to-blue-600" },
    { name: "React", icon: Globe, color: "from-cyan-400 to-blue-500" },
    { name: "Node.js", icon: Server, color: "from-green-400 to-emerald-600" },
    { name: "TensorFlow", icon: Brain, color: "from-orange-400 to-red-500" },
    { name: "MongoDB", icon: Database, color: "from-green-500 to-teal-600" },
    { name: "Git", icon: GitBranch, color: "from-orange-500 to-red-600" },
  ];

  return (
    <section id="tech" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent mb-4">
            ⚙️ Tech Stack
          </h2>
          <p className="text-muted-foreground text-lg">Technologies I work with</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="group p-6 rounded-2xl bg-card/30 backdrop-blur-lg border border-border/30 hover:border-primary/50 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]"
            >
              <div className="flex flex-col items-center gap-4">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${tech.color} p-3 group-hover:rotate-12 transition-transform duration-300`}>
                  <tech.icon className="w-full h-full text-white" />
                </div>
                <span className="text-lg font-semibold text-foreground">{tech.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
