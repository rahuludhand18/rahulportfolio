import { MessageSquare, Shield, Utensils, Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Projects = () => {
  const projects = [
    {
      title: "AI Chatbot",
      description: "Empathetic conversational AI with natural language understanding and context-aware responses.",
      icon: MessageSquare,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "Fraud Detection System",
      description: "Machine learning model detecting anomalies in real-time transactions with 95% accuracy.",
      icon: Shield,
      gradient: "from-red-500 to-pink-500",
    },
    {
      title: "Food Customization App",
      description: "Personalized meal recommendations using collaborative filtering and preference learning.",
      icon: Utensils,
      gradient: "from-orange-500 to-yellow-500",
    },
    {
      title: "Lovable AI Model",
      description: "Explainable AI framework focusing on transparency and human-aligned decision making.",
      icon: Sparkles,
      gradient: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent mb-4">
            💼 Projects
          </h2>
          <p className="text-muted-foreground text-lg">Building the future, one model at a time</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Card
              key={project.title}
              className="group bg-card/30 backdrop-blur-lg border-border/30 hover:border-primary/50 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(139,92,246,0.3)]"
            >
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${project.gradient} p-2.5 mb-4 group-hover:rotate-12 transition-transform duration-300`}>
                  <project.icon className="w-full h-full text-white" />
                </div>
                <CardTitle className="text-xl text-foreground">{project.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground text-base">
                  {project.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
