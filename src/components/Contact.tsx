import { Mail, Linkedin, Github, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const contacts = [
    {
      name: "Message Me",
      icon: MessageSquare,
      link: "mailto:rahul@lovable.ai?subject=Let's Connect",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      name: "Email",
      icon: Mail,
      link: "mailto:rahul@lovable.ai",
      gradient: "from-red-500 to-orange-500",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      link: "https://linkedin.com/in/rahulrudhand",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      name: "GitHub",
      icon: Github,
      link: "https://github.com/rahulrudhand",
      gradient: "from-gray-500 to-slate-600",
    },
  ];

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent mb-4">
            🌐 Get In Touch
          </h2>
          <p className="text-muted-foreground text-lg">Let's build something amazing together</p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {contacts.map((contact) => (
            <a
              key={contact.name}
              href={contact.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="outline"
                size="lg"
                className="group bg-card/30 backdrop-blur-lg border-border/30 hover:border-primary/50 transition-all duration-300 hover:scale-110 hover:shadow-[0_0_30px_rgba(139,92,246,0.4)]"
              >
                <div className={`w-6 h-6 mr-3 bg-gradient-to-br ${contact.gradient} rounded-md p-1 group-hover:rotate-12 transition-transform duration-300`}>
                  <contact.icon className="w-full h-full text-white" />
                </div>
                <span className="text-foreground font-semibold">{contact.name}</span>
              </Button>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
